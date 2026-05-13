'use client';
import { useState, useRef, useEffect } from 'react';
import { Search, Send, Phone, MoreVertical, ArrowLeft, Smile, Image, Paperclip, Package, MessageSquare } from 'lucide-react';
import { MOCK_CONVERSATIONS, MOCK_USERS } from '../../lib/mockData';

const ME = MOCK_USERS[0];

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
            <span className="text-[10px] text-white font-bold">{conv.unread}</span>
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
          <p className="text-xs text-blue-600 font-medium truncate">{conv.listing.title}</p>
        </div>
      </div>
    </button>
  );
}

// Enhanced Chat Bubble with clean design
function ChatBubble({ msg, isMe }) {
  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-4`}>
      {!isMe && (
        <img src={MOCK_USERS[1].avatar} alt="" className="w-8 h-8 rounded-full object-cover mr-2 self-end flex-shrink-0 ring-2 ring-gray-100" />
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
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const [activeConv, setActiveConv] = useState(MOCK_CONVERSATIONS[0]);
  const [newMsg, setNewMsg] = useState('');
  const [mobileView, setMobileView] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    const msg = { 
      id: `m${Date.now()}`, 
      text: newMsg.trim(), 
      sender: 'me', 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setConversations((convs) =>
      convs.map((c) =>
        c.id === activeConv.id
          ? { ...c, messages: [...c.messages, msg], lastMessage: newMsg.trim(), lastTime: 'Now' }
          : c
      )
    );
    setActiveConv((c) => ({ ...c, messages: [...c.messages, msg] }));
    setNewMsg('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.listing.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getUnreadCount = () => {
    return conversations.reduce((total, conv) => total + (conv.unread || 0), 0);
  };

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
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Messages</h2>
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
              {filteredConversations.length > 0 ? (
                filteredConversations.map((conv) => (
                  <ConversationItem
                    key={conv.id}
                    conv={conv}
                    active={activeConv?.id === conv.id}
                    onClick={() => { setActiveConv(conv); setMobileView('chat'); }}
                  />
                ))
              ) : (
                <div className="text-center py-8">
                  <MessageSquare size={40} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No conversations found</p>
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
                    <div className="flex items-center gap-2">
                      <Package size={12} className="text-gray-400" />
                      <p className="text-xs text-blue-600 truncate">{activeConv.listing.title}</p>
                    </div>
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

                {/* Listing snippet */}
                <div className="mx-4 my-3 flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl p-3">
                  <img 
                    src={activeConv.listing.images?.[0]} 
                    alt="" 
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0" 
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-gray-900 truncate">{activeConv.listing.title}</p>
                    <p className="text-sm text-blue-600 font-bold">₹ {activeConv.listing.price?.toLocaleString()}</p>
                  </div>
                  <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors">
                    View Listing
                  </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-3 bg-gray-50">
                  {/* Date separator */}
                  <div className="text-center my-3">
                    <span className="text-[10px] text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">Today</span>
                  </div>

                  {activeConv.messages.map((msg) => (
                    <ChatBubble key={msg.id} msg={msg} isMe={msg.sender === 'me'} />
                  ))}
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
                      disabled={!newMsg.trim()}
                      className="w-12 h-12 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-all active:scale-95 flex-shrink-0 shadow-lg"
                    >
                      <Send size={18} className="text-white" />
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
