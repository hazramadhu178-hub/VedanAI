import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Calendar, X, Settings, Bell, LogOut, User, MessageSquare } from 'lucide-react';
import { AVATARS } from '../data/dashboardData';
import { SearchTiltedIcon } from '../components/Icons';

export const Header = ({
  sidebarCollapsed,
  onToggleSidebar,
  onMobileMenuToggle,
  onLogoClick,
  searchQuery,
  onSearchChange,
  headerBgClass,
  headerDarkText,
  onShowToast,
  onOpenSettings,
  onSignOut,
  userName,
  userRole,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const textPrimary = headerDarkText ? 'text-[#495057]' : 'text-white';
  const textMuted = headerDarkText ? 'text-[#6c757d]' : 'text-white/80';

  const HamburgerLines = () => (
    <span className="flex flex-col gap-[4px] w-[18px]">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-[2px] w-full rounded-full ${headerDarkText ? 'bg-[#3f6ad8]' : 'bg-white'}`}
        />
      ))}
    </span>
  );

  return (
    <header
      ref={dropdownRef}
      className={`sticky top-0 z-40 h-[60px] w-full flex items-center architect-header-shadow transition-colors duration-200 ${headerBgClass}`}
    >
      {/* Brand / sidebar toggle */}
      <div
        className={`h-full flex items-center justify-between px-5 shrink-0 transition-all duration-200 ${
          sidebarCollapsed ? 'lg:w-[76px] w-[240px]' : 'w-[240px]'
        }`}
      >
        <a
          href="#dashboard"
          onClick={(e) => { e.preventDefault(); onLogoClick(); }}
          className={`font-architect-logo text-[23px] tracking-[-0.01em] select-none leading-none transition-opacity ${
            headerDarkText ? 'text-[#1c1e21]' : 'text-white'
          } ${sidebarCollapsed ? 'lg:hidden block' : 'block'}`}
        >
          VedanAI
        </a>

        {/* Desktop sidebar toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          title="Toggle Sidebar"
          className={`hidden lg:flex items-center justify-center p-1.5 rounded hover:bg-black/5 transition-colors cursor-pointer ${
            sidebarCollapsed ? 'mx-auto' : ''
          }`}
        >
          <HamburgerLines />
        </button>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={onMobileMenuToggle}
          title="Open Navigation"
          className="lg:hidden flex items-center justify-center p-1.5 rounded hover:bg-black/5 cursor-pointer"
        >
          <HamburgerLines />
        </button>
      </div>

      {/* Main header bar */}
      <div className="flex-1 h-full flex items-center justify-between px-4 sm:px-6">
        {/* Search */}
        <div className="relative flex items-center">
          {searchOpen ? (
            <div className="flex items-center bg-[#eef1f6] rounded-full h-[40px] pl-4 pr-2 w-[210px] sm:w-[270px]">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Type to search..."
                className="bg-transparent text-[13px] text-[#495057] placeholder-[#868e96] outline-none flex-1 min-w-0"
              />
              <button
                type="button"
                onClick={() => { onSearchChange(''); setSearchOpen(false); }}
                className="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center text-[#3f6ad8] cursor-pointer"
                title="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title="Search"
              className={`w-[40px] h-[40px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                headerDarkText
                  ? 'bg-[#eef1f6] hover:bg-[#e2e7f0] text-[#3f6ad8]'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
            >
              <SearchTiltedIcon className="w-[18px] h-[18px]" />
            </button>
          )}
        </div>

        {/* Right: profile dropdown + settings shortcut */}
        <div className="flex items-center gap-3" ref={dropdownRef}>
          {/* Settings shortcut */}
          <button
            type="button"
            onClick={onOpenSettings}
            title="Settings"
            className={`hidden sm:flex items-center justify-center w-[36px] h-[36px] rounded-full transition-colors cursor-pointer ${
              headerDarkText ? 'hover:bg-[#eef1f6] text-[#6c757d]' : 'hover:bg-white/15 text-white/80'
            }`}
          >
            <Settings className="w-[16px] h-[16px]" />
          </button>

          {/* Profile button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((v) => !v)}
              className="flex items-center gap-2 cursor-pointer focus:outline-none"
            >
              <img
                src={AVATARS.alina}
                alt={userName}
                className="w-[36px] h-[36px] rounded-full object-cover border border-black/5"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://ui-avatars.com/api/?name=' + encodeURIComponent(userName) + '&background=3f6ad8&color=fff';
                }}
              />
              <div className="hidden sm:block text-left">
                <div className={`text-[13px] font-bold leading-tight ${textPrimary}`}>{userName}</div>
                <div className={`text-[11px] leading-tight ${textMuted}`}>{userRole}</div>
              </div>
              <ChevronDown
                className={`w-[13px] h-[13px] transition-transform ${profileMenuOpen ? 'rotate-180' : ''} ${textMuted}`}
              />
            </button>

            {/* Profile dropdown */}
            {profileMenuOpen && (
              <div className="absolute right-0 top-12 w-52 bg-white rounded-[4px] architect-card-shadow border border-gray-100 overflow-hidden z-50">
                <div className="bg-midnight-bloom px-4 py-3 text-white">
                  <div className="text-[13px] font-bold">{userName}</div>
                  <div className="text-[11px] text-white/75">{userRole}</div>
                </div>
                <div className="p-1.5 text-[13px] text-[#495057]">
                  <button
                    type="button"
                    onClick={() => { setProfileMenuOpen(false); onOpenSettings(); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" /> My Account
                  </button>
                  <button
                    type="button"
                    onClick={() => { setProfileMenuOpen(false); onShowToast('Notifications', 'No new notifications.'); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5" /> Notifications
                  </button>
                  <button
                    type="button"
                    onClick={() => { setProfileMenuOpen(false); onShowToast('Messages', 'Opening messages...'); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Messages
                  </button>
                  <div className="my-1 border-t border-gray-100" />
                  <button
                    type="button"
                    onClick={() => { setProfileMenuOpen(false); onSignOut(); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded text-[#6c757d] hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Calendar shortcut button */}
          <button
            type="button"
            onClick={() => onShowToast('Calendar', 'No upcoming events scheduled.')}
            title="Calendar"
            className="w-[33px] h-[31px] rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] active:scale-95 text-white flex items-center justify-center shadow-[0_2px_6px_rgba(63,106,216,0.38)] transition-all cursor-pointer"
          >
            <Calendar className="w-[15px] h-[15px] stroke-[2]" />
          </button>
        </div>
      </div>
    </header>
  );
};
