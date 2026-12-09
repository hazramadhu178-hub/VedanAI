import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Header } from './layouts/Header';
import { Sidebar } from './layouts/Sidebar';
import { ThemeCustomizerDrawer, HEADER_THEMES, SIDEBAR_THEMES } from './layouts/ThemeCustomizerDrawer';
import { AdminContext } from './context/AdminContext';
import { DEFAULT_VIEW } from './config/navigation';
import { PAGES } from './pages';
import { DEMO_EMAIL } from './auth/authService';
import './admin.css';
const PREFS_KEY = 'admin-prefs';
const PROFILE_KEY = 'admin-profile';
const DEFAULT_PROFILE = {
  name: 'Alina Mclourd',
  role: 'VP People Manager',
  email: DEMO_EMAIL,
};
const DEFAULT_PREFS = {
  headerId: HEADER_THEMES[0].id,
  sidebarId: SIDEBAR_THEMES[0].id,
  collapsed: false,
  extraWidgets: false,
};
function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}
export function AdminApp({ onSignOut }) {
  const [view, setView] = useState(DEFAULT_VIEW);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [prefs, setPrefs] = useState(() => readJson(PREFS_KEY, DEFAULT_PREFS));
  const [profile, setProfileState] = useState(() => readJson(PROFILE_KEY, DEFAULT_PROFILE));
  useEffect(() => writeJson(PREFS_KEY, prefs), [prefs]);
  useEffect(() => writeJson(PROFILE_KEY, profile), [profile]);
  // Always start a page at the top
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);
  const headerTheme = HEADER_THEMES.find((t) => t.id === prefs.headerId) ?? HEADER_THEMES[0];
  const sidebarTheme = SIDEBAR_THEMES.find((t) => t.id === prefs.sidebarId) ?? SIDEBAR_THEMES[0];
  const showToast = useCallback((title, message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, title, message }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);
  const ctx = useMemo(
    () => ({
      view,
      navigate: setView,
      showToast,
      headerTheme,
      setHeaderTheme: (t) => setPrefs((p) => ({ ...p, headerId: t.id })),
      sidebarTheme,
      setSidebarTheme: (t) => setPrefs((p) => ({ ...p, sidebarId: t.id })),
      sidebarCollapsed: prefs.collapsed,
      setSidebarCollapsed: (v) => setPrefs((p) => ({ ...p, collapsed: v })),
      resetAppearance: () =>
        setPrefs((p) => ({
          ...p,
          headerId: HEADER_THEMES[0].id,
          sidebarId: SIDEBAR_THEMES[0].id,
          collapsed: false,
        })),
      showExtraWidgets: prefs.extraWidgets,
      setShowExtraWidgets: (v) => setPrefs((p) => ({ ...p, extraWidgets: v })),
      searchQuery,
      profile,
      setProfile: setProfileState,
      signOut: onSignOut,
    }),
    [view, showToast, headerTheme, sidebarTheme, prefs, searchQuery, profile, onSignOut]
  );
  const Page = PAGES[view];
  return (
    <AdminContext.Provider value={ctx}>
      <div className="admin-root min-h-screen bg-[#f1f4f6] text-[#495057] flex flex-col">
        <Header
          sidebarCollapsed={prefs.collapsed}
          onToggleSidebar={() => ctx.setSidebarCollapsed(!prefs.collapsed)}
          onMobileMenuToggle={() => setMobileMenuOpen(true)}
          onLogoClick={() => setView(DEFAULT_VIEW)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          headerBgClass={headerTheme.bgClass}
          headerDarkText={headerTheme.darkText}
          onShowToast={showToast}
          onOpenSettings={() => setView('settings')}
          onSignOut={onSignOut}
          userName={profile.name}
          userRole={profile.role}
        />

        <div className="flex flex-1 min-w-0">
          <Sidebar
            activeView={view}
            onSelectView={setView}
            collapsed={prefs.collapsed}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
            onGoHome={() => setView(DEFAULT_VIEW)}
            sidebarBgClass={sidebarTheme.bgClass}
            sidebarDarkText={sidebarTheme.darkText}
          />

          <main className="flex-1 min-w-0 pb-10">
            <Page key={view} />
          </main>
        </div>

        {/* Floating quick theme button */}
        <button
          type="button"
          onClick={() => setThemeDrawerOpen(true)}
          title="Open Theme Customizer"
          className="fixed right-5 bottom-6 z-40 w-[48px] h-[48px] rounded-full bg-[#f7b924] hover:bg-[#eab01e] active:scale-95 text-[#212529] flex items-center justify-center shadow-[0_6px_18px_rgba(247,185,36,0.45),0_2px_6px_rgba(0,0,0,0.14)] transition-all cursor-pointer group"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-[21px] h-[21px] group-hover:rotate-45 transition-transform duration-300"
          >
            <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z" />
          </svg>
        </button>

        <ThemeCustomizerDrawer
          open={themeDrawerOpen}
          onClose={() => setThemeDrawerOpen(false)}
          headerThemeId={headerTheme.id}
          onSelectHeaderTheme={ctx.setHeaderTheme}
          sidebarThemeId={sidebarTheme.id}
          onSelectSidebarTheme={ctx.setSidebarTheme}
          showExtraWidgets={prefs.extraWidgets}
          onToggleExtraWidgets={() => ctx.setShowExtraWidgets(!prefs.extraWidgets)}
          onResetDefaults={() => {
            ctx.resetAppearance();
            ctx.setShowExtraWidgets(false);
            showToast('Defaults Restored', 'Theme reset to original ArchitectUI light layout.');
          }}
        />

        {/* Toasts */}
        <div className="fixed top-[74px] right-5 z-[60] flex flex-col gap-2.5 pointer-events-none">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="pointer-events-auto w-80 max-w-[calc(100vw-2.5rem)] bg-white border-l-4 border-[#3f6ad8] rounded-[4px] architect-card-shadow p-3.5 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-[#3f6ad8] shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#495057]">{toast.title}</div>
                <div className="text-[12px] text-[#6c757d] mt-0.5 leading-snug">{toast.message}</div>
              </div>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-[#adb5bd] hover:text-[#495057] cursor-pointer"
                aria-label="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminContext.Provider>
  );
}
