import React from 'react';
import { X } from 'lucide-react';
import { NAV_GROUPS } from '../config/navigation';
export const Sidebar = ({
  activeView,
  onSelectView,
  collapsed,
  mobileOpen,
  onCloseMobile,
  onGoHome,
  sidebarBgClass,
  sidebarDarkText,
}) => {
  const headingColor = sidebarDarkText ? 'text-[#3f6ad8]' : 'text-white/60';
  const itemDefaultText = sidebarDarkText
    ? 'text-[#343a40] hover:bg-[#e0f3ff]/60 hover:text-[#3f6ad8]'
    : 'text-white/80 hover:bg-white/10 hover:text-white';
  const itemActiveClass = sidebarDarkText
    ? 'bg-[#e0f3ff] text-[#343a40] font-bold'
    : 'bg-white/20 text-white font-bold';
  const iconDefaultColor = sidebarDarkText ? 'text-[#adb5bd]' : 'text-white/55';
  const iconActiveColor = sidebarDarkText ? 'text-[#5b7fda]' : 'text-white';
  const handleNavClick = (view) => {
    onSelectView(view);
    onCloseMobile();
  };
  const renderNavContent = (isCompact) => (
    <nav className="py-3.5 px-3.5 select-none space-y-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.heading}>
          {!isCompact && (
            <div
              className={`text-[11px] font-bold uppercase tracking-[0.03em] px-2.5 mb-1.5 ${headingColor}`}
            >
              {group.heading}
            </div>
          )}
          <div className="space-y-0.5">
            {group.items.map(({ id, label, Icon }) => {
              const isActive = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  title={label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-2.5 py-[9px] rounded-[4px] text-[13px] transition-colors cursor-pointer ${isActive ? itemActiveClass : itemDefaultText} ${isCompact ? 'justify-center px-0' : ''}`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 stroke-[1.6] ${isActive ? iconActiveColor : iconDefaultColor}`}
                  />
                  {!isCompact && <span className="truncate">{label}</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 architect-sidebar-shadow transition-all duration-200 min-h-[calc(100vh-60px)] z-30 ${sidebarBgClass} ${collapsed ? 'w-[76px]' : 'w-[240px]'}`}
      >
        <div className="sticky top-[60px] max-h-[calc(100vh-60px)] overflow-y-auto architect-scroll">
          {renderNavContent(collapsed)}
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/35 backdrop-blur-[1px]" onClick={onCloseMobile} />
          <aside
            className={`relative w-[250px] max-w-[82vw] h-full overflow-y-auto architect-scroll z-10 shadow-2xl ${sidebarBgClass}`}
          >
            <div className="h-[60px] px-5 flex items-center justify-between border-b border-black/5">
              <button
                type="button"
                onClick={() => {
                  onGoHome();
                  onCloseMobile();
                }}
                className={`font-architect-logo text-[22px] cursor-pointer ${sidebarDarkText ? 'text-[#1c1e21]' : 'text-white'}`}
              >
                Architect
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded hover:bg-black/5 text-[#495057] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
};
