import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Calendar,
  X,
  Database,
  SquarePen,
  Settings,
  Bell,
  CheckCircle2,
  LogOut,
  User,
  MessageSquare,
} from 'lucide-react';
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
  const [activeNavPopover, setActiveNavPopover] = useState(null);
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
        setActiveNavPopover(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const textPrimary = headerDarkText ? 'text-[#495057]' : 'text-white';
  const textMuted = headerDarkText ? 'text-[#6c757d]' : 'text-white/80';
  const iconMuted = headerDarkText ? 'text-[#b5bcc4]' : 'text-white/70';
  return (
    <header
      ref={dropdownRef}
      className={`sticky top-0 z-40 h-[60px] w-full flex items-center architect-header-shadow transition-colors duration-200 ${headerBgClass}`}
    >
      {/* Left Brand / Sidebar Header Section */}
      <div
        className={`h-full flex items-center justify-between px-5 shrink-0 transition-all duration-200 ${sidebarCollapsed ? 'lg:w-[76px] w-[240px]' : 'w-[240px]'}`}
      >
        <a
          href="#dashboard"
          onClick={(e) => {
            e.preventDefault();
            onLogoClick();
          }}
          className={`font-architect-logo text-[23px] tracking-[-0.01em] select-none leading-none transition-opacity ${headerDarkText ? 'text-[#1c1e21]' : 'text-white'} ${sidebarCollapsed ? 'lg:hidden block' : 'block'}`}
        >
          Architect
        </a>

        {/* Desktop Sidebar Hamburger */}
        <button
          type="button"
          onClick={onToggleSidebar}
          title="Toggle Sidebar Navigation"
          className={`hidden lg:flex items-center justify-center p-1.5 rounded hover:bg-black/5 transition-colors cursor-pointer ${sidebarCollapsed ? 'mx-auto' : ''}`}
        >
          <span className="flex flex-col gap-[4px] w-[18px]">
            <span
              className={`h-[2px] w-full rounded-full transition-all ${headerDarkText ? 'bg-[#3f6ad8]' : 'bg-white'}`}
            />
            <span
              className={`h-[2px] w-full rounded-full transition-all ${headerDarkText ? 'bg-[#3f6ad8]' : 'bg-white'}`}
            />
            <span
              className={`h-[2px] w-full rounded-full transition-all ${headerDarkText ? 'bg-[#3f6ad8]' : 'bg-white'}`}
            />
          </span>
        </button>

        {/* Mobile Menu Hamburger */}
        <button
          type="button"
          onClick={onMobileMenuToggle}
          title="Open Navigation"
          className="lg:hidden flex items-center justify-center p-1.5 rounded hover:bg-black/5 cursor-pointer"
        >
          <span className="flex flex-col gap-[4px] w-[18px]">
            <span className={`h-[2px] w-full rounded-full ${headerDarkText ? 'bg-[#3f6ad8]' : 'bg-white'}`} />
            <span className={`h-[2px] w-full rounded-full ${headerDarkText ? 'bg-[#3f6ad8]' : 'bg-white'}`} />
            <span className={`h-[2px] w-full rounded-full ${headerDarkText ? 'bg-[#3f6ad8]' : 'bg-white'}`} />
          </span>
        </button>
      </div>

      {/* Main Header Content Bar */}
      <div className="flex-1 h-full flex items-center justify-between px-4 sm:px-6">
        {/* Left: Expanding Search + Nav Links */}
        <div className="flex items-center">
          {/* Search Wrapper */}
          <div className="relative flex items-center">
            {searchOpen ? (
              <div className="flex items-center bg-[#eef1f6] rounded-full h-[40px] pl-4 pr-2 w-[210px] sm:w-[270px] transition-all duration-200">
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
                  onClick={() => {
                    onSearchChange('');
                    setSearchOpen(false);
                  }}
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
                title="Search Dashboard"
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

          {/* Top Nav Items: Statistics | Projects | Settings */}
          <nav className="hidden md:flex items-center ml-5 gap-5 relative">
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveNavPopover(activeNavPopover === 'stats' ? null : 'stats')}
                className={`flex items-center gap-1.5 text-[13px] font-normal transition-colors cursor-pointer ${textMuted} hover:text-[#3f6ad8]`}
              >
                <Database className={`w-[14px] h-[14px] stroke-[1.7] ${iconMuted}`} />
                <span>Statistics</span>
              </button>

              {activeNavPopover === 'stats' && (
                <div className="absolute left-0 top-9 w-64 bg-white rounded-[4px] architect-card-shadow border border-gray-100 p-4 z-50">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#3f6ad8] mb-2.5">
                    Live System Telemetry
                  </div>
                  <div className="space-y-2.5 text-[12.5px]">
                    <div className="flex justify-between items-center">
                      <span className="text-[#6c757d]">API Latency</span>
                      <span className="font-semibold text-[#3ac47d]">24 ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#6c757d]">Active Sessions</span>
                      <span className="font-semibold text-[#495057]">1,428</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#6c757d]">Memory Load</span>
                      <span className="font-semibold text-[#f7b924]">61.4%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveNavPopover(activeNavPopover === 'projects' ? null : 'projects')}
                className={`flex items-center gap-1.5 text-[13px] font-normal transition-colors cursor-pointer ${textMuted} hover:text-[#3f6ad8]`}
              >
                <SquarePen className={`w-[14px] h-[14px] stroke-[1.7] ${iconMuted}`} />
                <span>Projects</span>
              </button>

              {activeNavPopover === 'projects' && (
                <div className="absolute left-0 top-9 w-64 bg-white rounded-[4px] architect-card-shadow border border-gray-100 p-4 z-50">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#3f6ad8] mb-2.5">
                    Active Workspaces
                  </div>
                  <div className="space-y-2 text-[12.5px]">
                    {[
                      { name: 'ArchitectUI v4.2', badge: 'Live', color: 'bg-[#3ac47d]' },
                      { name: 'Analytics Redesign', badge: 'In Review', color: 'bg-[#16aaff]' },
                      { name: 'CRM Widget Pack', badge: 'Q3', color: 'bg-[#f7b924]' },
                    ].map((proj) => (
                      <button
                        key={proj.name}
                        type="button"
                        onClick={() => {
                          setActiveNavPopover(null);
                          onShowToast('Project Selected', `Switched context to ${proj.name}`);
                        }}
                        className="w-full flex items-center justify-between py-1.5 px-2 rounded hover:bg-[#f1f4f6] text-left cursor-pointer"
                      >
                        <span className="text-[#495057] font-medium">{proj.name}</span>
                        <span
                          className={`${proj.color} text-white text-[10px] font-semibold px-1.5 py-0.5 rounded`}
                        >
                          {proj.badge}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              className={`flex items-center gap-1.5 text-[13px] font-normal transition-colors cursor-pointer ${textMuted} hover:text-[#3f6ad8]`}
            >
              <Settings className={`w-[14px] h-[14px] stroke-[1.7] ${iconMuted}`} />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* Right: User Profile + Calendar Action Button */}
        <div className="flex items-center">
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((v) => !v)}
              className="flex items-center group cursor-pointer focus:outline-none"
            >
              <img
                src={AVATARS.alina}
                alt={userName}
                className="w-[40px] h-[40px] rounded-full object-cover shadow-xs border border-black/5"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://ui-avatars.com/api/?name=' +
                    encodeURIComponent(userName) +
                    '&background=3f6ad8&color=fff';
                }}
              />
              <ChevronDown
                className={`w-[13px] h-[13px] ml-1.5 transition-transform ${profileMenuOpen ? 'rotate-180' : ''} ${textMuted}`}
              />
              <div className="hidden sm:block text-left ml-3">
                <div className={`text-[13.5px] font-bold leading-[1.18] ${textPrimary}`}>{userName}</div>
                <div className={`text-[11.5px] font-normal leading-[1.2] mt-0.5 ${textMuted}`}>
                  {userRole}
                </div>
              </div>
            </button>

            {/* User Profile Dropdown */}
            {profileMenuOpen && (
              <div className="absolute right-0 top-12 w-64 bg-white rounded-[4px] architect-card-shadow border border-gray-100 overflow-hidden z-50">
                <div className="bg-midnight-bloom p-4 text-white flex items-center gap-3">
                  <img
                    src={AVATARS.alina}
                    alt={userName}
                    className="w-10 h-10 rounded-full object-cover border border-white/25"
                  />
                  <div>
                    <div className="text-[13.5px] font-bold">{userName}</div>
                    <div className="text-[11.5px] text-white/75">{userRole}</div>
                  </div>
                </div>
                <div className="p-2 text-[13px] text-[#495057]">
                  <div className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#868e96]">
                    Activity
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onShowToast('Messages', 'You have 8 unread messages from the design team.');
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-3.5 h-3.5" /> Chat
                    </span>
                    <span className="bg-[#16aaff] text-white text-[10.5px] font-bold px-2 py-0.5 rounded-full">
                      8
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onOpenSettings();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5" /> My Account
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onShowToast('Notifications', 'All alerts acknowledged.');
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded hover:bg-[#e0f3ff] hover:text-[#3f6ad8] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Bell className="w-3.5 h-3.5" /> Logs &amp; Alerts
                    </span>
                    <span className="bg-[#d92550] text-white text-[10.5px] font-bold px-2 py-0.5 rounded-full">
                      2
                    </span>
                  </button>
                  <div className="my-1.5 border-t border-gray-100" />
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onShowToast('Status Updated', 'Status set to Online & Available.');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded text-[#3ac47d] hover:bg-emerald-50 transition-colors cursor-pointer font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active Session
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onSignOut();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded text-[#6c757d] hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Blue Rightmost Calendar Toast Button */}
          <button
            type="button"
            onClick={() =>
              onShowToast(
                'Analytics Calendar',
                'Q3 Executive Review scheduled with ' + userName + ' at 3:00 PM.'
              )
            }
            title="Show Calendar Notification"
            className="ml-4 w-[33px] h-[31px] rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] active:scale-95 text-white flex items-center justify-center shadow-[0_2px_6px_rgba(63,106,216,0.38)] transition-all cursor-pointer"
          >
            <Calendar className="w-[15px] h-[15px] stroke-[2]" />
          </button>
        </div>
      </div>
    </header>
  );
};
