import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * TopNavbar — AWS-style top navigation bar.
 *
 * Fixed at the top of the viewport (h-[50px], z-50).
 * Contains: logo area, search bar, notification bell, region, and account info.
 *
 * Props:
 *   onToggleSidebar: () => void — callback to toggle mobile sidebar
 */
export default function TopNavbar({ onToggleSidebar }) {
  const [searchValue, setSearchValue] = useState('');
  const { user, logout } = useAuth();
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  // Close account dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 h-[50px] bg-aws-navy z-50 flex items-center px-4 shadow-md">
      {/* ---- Left: Hamburger + Logo ---- */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger menu */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden text-white hover:text-aws-orange transition-colors p-1 cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Cloud Console logo */}
        <div className="flex items-center gap-2 cursor-pointer select-none">
          {/* Cloud icon */}
          <svg className="w-7 h-7 text-aws-orange" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
          <div className="flex flex-col leading-tight">
            <span className="text-white text-aws-sm font-bold tracking-wide">Cloud Console</span>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-6 bg-gray-500 mx-2" />

        {/* Services label */}
        <span className="hidden sm:inline text-gray-300 text-aws-sm hover:text-white cursor-pointer transition-colors">
          Services
        </span>
      </div>

      {/* ---- Center: Search bar ---- */}
      <div className="flex-1 max-w-xl mx-4 hidden md:block">
        <div className="relative">
          {/* Search icon */}
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search [Alt+S]"
            className="w-full pl-10 pr-4 py-1.5 bg-white/15 text-white placeholder-gray-400 text-aws-sm rounded-md border border-gray-600 focus:outline-none focus:ring-1 focus:ring-aws-blue focus:bg-white/25 transition-colors"
          />
          {/* Keyboard shortcut badge */}
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-[10px] border border-gray-600 rounded px-1 py-0.5 hidden lg:inline">
            Alt+S
          </span>
        </div>
      </div>

      {/* ---- Right: Notifications, Region, Account ---- */}
      <div className="flex items-center gap-1">
        {/* Notification bell */}
        <button className="relative text-gray-300 hover:text-white p-2 transition-colors cursor-pointer" aria-label="Notifications">
          <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-600 mx-1" />

        {/* Region indicator */}
        <button className="flex items-center gap-1.5 text-gray-300 hover:text-white px-2 py-1 rounded transition-colors text-aws-sm cursor-pointer">
          {/* Globe icon */}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="hidden sm:inline">Local Cloud</span>
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-600 mx-1" />

        {/* Account menu with dropdown */}
        <div className="relative" ref={accountRef}>
          <button
            onClick={() => setAccountOpen(!accountOpen)}
            className="flex items-center gap-1.5 text-gray-300 hover:text-white px-2 py-1 rounded transition-colors text-aws-sm cursor-pointer"
          >
            {/* User icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="hidden sm:inline">{user?.username || 'Account'}</span>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          {/* Account dropdown */}
          {accountOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-aws-border rounded shadow-lg z-20">
              {user && (
                <div className="px-4 py-3 border-b border-aws-border">
                  <p className="text-aws-sm font-semibold text-aws-text">{user.username}</p>
                  <p className="text-[11px] text-aws-text-label">{user.email}</p>
                </div>
              )}
              <button
                onClick={() => { setAccountOpen(false); logout(); }}
                className="w-full text-left px-4 py-2.5 text-aws-sm text-aws-red hover:bg-aws-red-bg transition-colors cursor-pointer flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
