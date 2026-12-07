'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Send, Phone, MoreVertical, ArrowLeft, Smile, Paperclip, Package, MessageSquare, Loader2 } from 'lucide-react';
import { apiMethods, absMediaUrl } from '../../lib/api';
import { useAuth } from '../../hooks/useAuth';
import Link from 'next/link';

function timeLabel(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  const diffDays = Math.floor((now - d) / 86400000);
  if (diffDays < 7) return d.toLocaleDateString([], { weekday: 'short' });
  return d.toLocaleDateString([], { day: 'numeric', month: 'short' });
}

function otherParticipant(chat, myId) {
  const parts = chat.participants || [];
  return parts.find((p) => String(p._id || p) !== String(myId)) || parts[0] || null;
}

function participantName(p) {
  if (!p) return 'User';
  return `${p.firstName || ''} ${p.lastName || ''}`.trim() || p.username || 'User';
}

function mapMessage(m, myId) {
  return {
    id: m._id,
    text: m.content || '',
    sender: String(m.sender?._id || m.sender) === String(myId) ? 'me' : 'other',
    time: timeLabel(m.createdAt),
    createdAt: m.createdAt,
  };
}

function mapConversation(chat, myId) {
  const other = otherParticipant(chat, myId);
  const last = chat.lastMessage;
  return {
    id: chat._id,
    user: {
      id: other?._id,
      name: participantName(other),
      avatar: absMediaUrl(other?.avatar) || `https://ui-avatars.com/api/?name=${encodeURIComponent(participantName(other))}&background=0D8ABC&color=fff`,
    },
    listing: null,
    lastMessage: last?.content || 'Start the conversation',
    lastTime: timeLabel(chat.lastActivity || last?.createdAt),
    unread: chat.unreadCount || 0,
    messages: [],
  };
}

// Enhanced Conversation Item with clean design
function ConversationItem({ conv, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-all duration-200 border-b border-gray-100 ${
        active ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-gray-50 border-l-4 border-l-transparent'
      }`}
    >
      <div className="relative flex-shrink-0">
        <img src={conv.user.avatar} alt={conv.user.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100" />
        {conv.unread > 0 && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center ring-2 ring-white">
            <span className="text-[10px] text-white font-bold">{conv.unread > 9 ? '9+' : conv.unread}</span>
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-semibold text-gray-900 truncate">{conv.user.name}</span>
          <span className="text-[11px] text-gray-500 flex-shrink-0 ml-2">{conv.lastTime}</span>
        </div>
        <p className="text-sm text-gray-600 truncate mb-1">{conv.lastMessage}</p>
        <div className="flex items-center gap-2">
          <Package size={12} className="text-gray-400" />
          <p className="text-xs text-blue-600 font-medium truncate">{conv.listing?.title || 'Direct message'}</p>
        </div>
      </div>
    </button>
  );
}

// Enhanced Chat Bubble with clean design
function ChatBubble({ msg, isMe, avatar }) {
  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-4`}>
      {!isMe && (
        <img src={avatar} alt="" className="w-8 h-8 rounded-full object-cover mr-2 self-end flex-shrink-0 ring-2 ring-gray-100" />
      )}
      <div className={`max-w-[75%] px-4 py-3 text-sm leading-relaxed rounded-2xl ${
        isMe
          ? 'bg-blue-600 text-white rounded-br-sm'
          : 'bg-gray-100 text-gray-900 rounded-bl-sm'
      }`}>
        {msg.text}
        <div className={`text-[10px] mt-1.5 ${isMe ? 'text-blue-100 text-right' : 'text-gray-500'}`}>
          {msg.time} {isMe && <span className="ml-1">✓✓</span>}
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [newMsg, setNewMsg] = useState('');
  const [mobileView, setMobileView] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const bottomRef = useRef(null);
  const myId = user?._id || user?.id;

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/login?next=/chat');
    }
  }, [authLoading, isAuthenticated, router]);

  const loadConversations = useCallback(async () => {
    if (!myId) return;
    setListLoading(true);
    try {
      const result = await apiMethods.getChats({ limit: 50 });
      const chats = result?.chats || [];
      setConversations(chats.map((c) => mapConversation(c, myId)));
    } catch (err) {
      console.error('Failed to load chats:', err);
    } finally {
      setListLoading(false);
    }
  }, [myId]);

  useEffect(() => {
    if (isAuthenticated && myId) loadConversations();
  }, [isAuthenticated, myId, loadConversations]);

  const loadMessages = useCallback(
    async (convId) => {
      setMessagesLoading(true);
      try {
        const result = await apiMethods.getChatMessages(convId, { limit: 50 });
        const msgs = (result?.messages || []).map((m) => mapMessage(m, myId)).reverse();
        setMessages(msgs);
        apiMethods.markChatRead(convId).catch(() => {});
        setConversations((prev) =>
          prev.map((c) => (c.id === convId ? { ...c, unread: 0 } : c)),
        );
      } catch (err) {
        console.error('Failed to load messages:', err);
        setMessages([]);
      } finally {
        setMessagesLoading(false);
      }
    },
    [myId],
  );

  useEffect(() => {
    if (activeConv) loadMessages(activeConv.id);
  }, [activeConv?.id, loadMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const text = newMsg.trim();
    if (!text || !activeConv || sending) return;
    setSending(true);
    // optimistic append
    const optimistic = {
      id: `tmp-${Date.now()}`,
      text,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, optimistic]);
    setNewMsg('');
    try {
      const res = await apiMethods.sendChatMessage(activeConv.id, text);
      const saved = mapMessage(res.data?.data || res.data, myId);
      setMessages((prev) => prev.map((m) => (m.id === optimistic.id ? saved : m)));
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConv.id
            ? { ...c, lastMessage: text, lastTime: 'Now' }
            : c,
        ),
      );
    } catch (err) {
      console.error('Failed to send message:', err);
      setMessages((prev) => prev.filter((m) => m.id !== optimistic.id));
      setNewMsg(text);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (conv.listing?.title || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getUnreadCount = () => conversations.reduce((t, c) => t + (c.unread || 0), 0);

  if (authLoading || (!isAuthenticated && !authLoading)) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <Loader2 className="animate-spin mx-auto text-blue-600 mb-4" size={32} />
        <p className="text-gray-500">Redirecting to login…</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden" style={{ height: 'calc(100vh - 160px)' }}>
        <div className="flex h-full">

          {/* Left: conversation list */}
          <div className={`flex-shrink-0 w-full sm:w-96 border-r border-gray-200 flex flex-col ${
            mobileView === 'chat' ? 'hidden sm:flex' : 'flex'
          }`}>
            {/* Header with search */}
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
                {getUnreadCount() > 0 && (
                  <span className="text-[11px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {getUnreadCount()} unread
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 border border-gray-200 focus-within:border-blue-500 transition-colors">
                <Search size={16} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-sm flex-1 outline-none text-gray-900 placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Conversation list */}
            <div className="flex-1 overflow-y-auto">
              {listLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="animate-spin text-blue-600" size={24} />
                </div>
              ) : filteredConversations.length > 0 ? (
                filteredConversations.map((conv) => (
                  <ConversationItem
                    key={conv.id}
                    conv={conv}
                    active={activeConv?.id === conv.id}
                    onClick={() => { setActiveConv(conv); setMessages([]); setMobileView('chat'); }}
                  />
                ))
              ) : (
                <div className="text-center py-8 px-4">
                  <MessageSquare size={40} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm mb-1">No conversations yet</p>
                  <p className="text-xs text-gray-400 mb-4">
                    Message a seller from any listing to start chatting.
                  </p>
                  <Link href="/" className="text-xs font-semibold text-blue-600 hover:underline">
                    Browse listings →
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right: chat window */}
          <div className={`flex-1 flex flex-col min-w-0 ${
            mobileView === 'list' ? 'hidden sm:flex' : 'flex'
          }`}>
            {activeConv ? (
              <>
                {/* User info header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 bg-white">
                  <button
                    onClick={() => setMobileView('list')}
                    className="sm:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ArrowLeft size={18} className="text-gray-600" />
                  </button>
                  <img
                    src={activeConv.user.avatar}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{activeConv.user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{activeConv.listing?.title || 'Direct message'}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                      <Phone size={16} className="text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                      <MoreVertical size={16} className="text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-3 bg-gray-50">
                  {messagesLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <Loader2 className="animate-spin text-blue-600" size={24} />
                    </div>
                  ) : (
                    <>
                      {messages.map((msg) => (
                        <ChatBubble key={msg.id} msg={msg} isMe={msg.sender === 'me'} avatar={activeConv.user.avatar} />
                      ))}
                      {messages.length === 0 && (
                        <p className="text-center text-xs text-gray-400 py-8">
                          No messages yet — say hello!
                        </p>
                      )}
                    </>
                  )}
                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="border-t border-gray-200 bg-white p-4">
                  <div className="flex items-end gap-2">
                    <div className="flex items-center gap-2 flex-1 bg-gray-50 border-2 border-gray-200 rounded-2xl px-4 py-3 focus-within:border-blue-600 transition-colors">
                      <button className="text-gray-400 hover:text-gray-600 transition-colors">
                        <Smile size={18} />
                      </button>
                      <textarea
                        value={newMsg}
                        onChange={(e) => setNewMsg(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        rows={1}
                        className="flex-1 bg-transparent text-sm outline-none resize-none text-gray-900 placeholder:text-gray-500 max-h-24"
                      />
                      <button className="text-gray-400 hover:text-gray-600 transition-colors">
                        <Paperclip size={16} />
                      </button>
                    </div>
                    <button
                      onClick={sendMessage}
                      disabled={!newMsg.trim() || sending}
                      className="w-12 h-12 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-all active:scale-95 flex-shrink-0 shadow-lg"
                    >
                      {sending ? <Loader2 size={18} className="text-white animate-spin" /> : <Send size={18} className="text-white" />}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-8 bg-gray-50">
                <div className="max-w-sm">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Messages</h3>
                  <p className="text-sm text-gray-600 mb-4">Select a conversation to start chatting</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
