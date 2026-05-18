'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageCircle, ShoppingBag, User } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';

// Custom Post Icon Component
const PostIcon = () => {
  return (
    <div className="relative" style={{ marginBottom: '4px' }}>
      <svg width="50" height="50" viewBox="0 0 100 100" className="drop-shadow-lg" aria-hidden="true">
        {/* White background circle */}
        <circle cx="50" cy="50" r="45" fill="white" />
        {/* Blue arc */}
        <circle cx="50" cy="50" r="45" stroke="#0481ff" strokeWidth="10" strokeDasharray="120 200" strokeLinecap="round" fill="none" transform="rotate(-120 50 50)" />
        {/* Teal arc */}
        <circle cx="50" cy="50" r="45" stroke="#2fb50a" strokeWidth="10" strokeDasharray="90 200" strokeLinecap="round" fill="none" transform="rotate(10 50 50)" />
        {/* Yellow arc */}
        <circle cx="50" cy="50" r="45" stroke="#ffc400" strokeWidth="10" strokeDasharray="110 200" strokeLinecap="round" fill="none" transform="rotate(120 50 50)" />
        {/* Plus Icon */}
        <g>
          <path d="M50 35 L50 65" stroke="#114C91" strokeWidth="8" strokeLinecap="round" />
          <path d="M35 50 L65 50" stroke="#114C91" strokeWidth="8" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export default function BottomNav() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Mock: check login status
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsLoggedIn(!!localStorage.getItem('gharsedeal_token'));
    }
  }, []);

  const navItems = useMemo(() => [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      href: '/',
      matchPaths: ['/'],
    },
    {
      id: 'chats',
      label: 'Chats',
      icon: MessageCircle,
      href: '/chat',
      matchPaths: ['/chat'],
    },
    {
      id: 'post',
      label: 'Post',
      icon: PostIcon,
      href: '/post',
      matchPaths: ['/post'],
      special: true,
    },
    {
      id: 'my-ads',
      label: 'My Ads',
      icon: ShoppingBag,
      href: isLoggedIn ? '/dashboard' : '/login',
      matchPaths: ['/dashboard'],
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      href: isLoggedIn ? '/dashboard' : '/login',
      matchPaths: ['/dashboard', '/login'],
    },
  ], [isLoggedIn]);

  // Don't show BottomNav on detail pages
  if (pathname?.startsWith('/listing/') || pathname?.startsWith('/seller/')) {
    return null;
  }

  return (
    <>
      {/* Spacer to prevent content from going under floating button */}
      <div className="lg:hidden h-20" />
      
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg z-40" aria-label="Main navigation">
        <div className="flex items-center justify-around py-2 relative">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSpecial = item.special;
            const isActive = item.matchPaths?.some(p => p === '/' ? pathname === '/' : pathname?.startsWith(p));

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`
                  flex flex-col items-center justify-center
                  ${isSpecial ? 'w-20 -mt-9' : 'flex-1 py-1 px-2'}
                  transition-all
                `}
              >
                <div className="relative">
                  {isSpecial ? (
                    <div className="transform transition-transform active:scale-95">
                      <Icon />
                    </div>
                  ) : (
                    <Icon
                      size={22}
                      style={{ color: isActive ? '#0481ff' : undefined }}
                      className={isActive ? '' : 'text-muted'}
                    />
                  )}
                
                </div>
                <span
                  className={`text-xs mt-1 font-medium ${
                    isSpecial ? 'text-muted mt-2' : (!isActive ? 'text-muted' : '')
                  }`}
                  style={{ color: isActive && !isSpecial ? '#0481ff' : undefined }}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}