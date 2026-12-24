import { useEffect, useState } from 'react';
import {
  User,
  Palette,
  LayoutDashboard,
  Bell,
  Lock,
  LogOut,
  RotateCcw,
  Check,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { HEADER_THEMES, SIDEBAR_THEMES } from '../layouts/ThemeCustomizerDrawer';

const NOTIF_KEY = 'admin-notifications';
const DEFAULT_NOTIFS = { email: true, push: false, digest: true, mentions: true };

const NOTIF_OPTIONS = [
  {
    key: 'email',
    label: 'Email notifications',
    desc: 'Get an email when someone replies to you or assigns a task.',
  },
  { key: 'push', label: 'Push notifications', desc: 'Show browser alerts for new messages.' },
  { key: 'digest', label: 'Weekly digest', desc: 'A Monday summary of sales, traffic and new users.' },
  { key: 'mentions', label: 'Mentions only', desc: 'Only notify me when I am @mentioned.' },
];

const inputCls =
  'w-full h-[38px] px-3 rounded-[4px] border text-[13px] text-[#495057] placeholder-[#adb5bd] outline-none bg-white';
const okBorder = 'border-[#ced4da] focus:border-[#3f6ad8] focus:ring-2 focus:ring-[#3f6ad8]/15';
const badBorder = 'border-[#d92550] focus:ring-2 focus:ring-[#d92550]/15';

function Section({ icon: Icon, title, description, children }) {
  return (
    <section className="bg-white rounded-[4px] architect-card-shadow">
      <div className="px-5 py-4 border-b border-[rgba(26,54,126,0.11)] flex items-start gap-3">
        <span className="w-8 h-8 rounded-[4px] bg-[#e0f3ff] text-[#3f6ad8] flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4" />
        </span>
        <div>
          <h2 className="text-[13px] font-bold uppercase tracking-[0.02em] text-[#495057]">{title}</h2>
          {description && <p className="text-[12.5px] text-[#868e96] mt-0.5">{description}</p>}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-[40px] h-[22px] rounded-full transition-colors shrink-0 cursor-pointer ${
        checked ? 'bg-[#3ac47d]' : 'bg-[#ced4da]'
      }`}
    >
      <span
        className={`absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-[18px]' : ''
        }`}
      />
    </button>
  );
}

function Row({ title, desc, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[#495057]">{title}</div>
        {desc && <div className="text-[12px] text-[#868e96] mt-0.5">{desc}</div>}
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const {
    profile,
    setProfile,
    headerTheme,
    setHeaderTheme,
    sidebarTheme,
    setSidebarTheme,
    sidebarCollapsed,
    setSidebarCollapsed,
    resetAppearance,
    showExtraWidgets,
    setShowExtraWidgets,
    showToast,
    signOut,
  } = useAdmin();

  /* ---- profile ---- */
  const [draft, setDraft] = useState(profile);
  const [profileErrors, setProfileErrors] = useState({});

  const profileDirty =
    draft.name !== profile.name || draft.role !== profile.role || draft.email !== profile.email;

  const saveProfile = (e) => {
    e.preventDefault();
    const errs = {};
    if (draft.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!draft.role.trim()) errs.role = 'Please enter your job title.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errs.email = 'Please enter a valid email.';
    setProfileErrors(errs);
    if (Object.keys(errs).length) return;
    setProfile({ name: draft.name.trim(), role: draft.role.trim(), email: draft.email.trim() });
    showToast('Profile saved', 'Your details were updated.');
  };

  /* ---- notifications (persisted) ---- */
  const [notifs, setNotifs] = useState(() => {
    try {
      return { ...DEFAULT_NOTIFS, ...JSON.parse(localStorage.getItem(NOTIF_KEY) || '{}') };
    } catch {
      return DEFAULT_NOTIFS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTIF_KEY, JSON.stringify(notifs));
    } catch {
      /* storage unavailable */
    }
  }, [notifs]);

  /* ---- password ---- */
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwErrors, setPwErrors] = useState({});
  const [showPw, setShowPw] = useState(false);

  const savePassword = (e) => {
    e.preventDefault();
    const errs = {};
    if (!pw.current) errs.current = 'Enter your current password.';
    if (pw.next.length < 8) errs.next = 'Use at least 8 characters.';
    else if (!/\d/.test(pw.next) || !/[a-zA-Z]/.test(pw.next)) errs.next = 'Include letters and numbers.';
    else if (pw.next === pw.current) errs.next = 'New password must be different.';
    if (pw.confirm !== pw.next) errs.confirm = 'Passwords do not match.';
    setPwErrors(errs);
    if (Object.keys(errs).length) return;
    setPw({ current: '', next: '', confirm: '' });
    showToast('Password updated', 'Demo app: the password is not stored anywhere.');
  };

  const Err = ({ text }) => (text ? <p className="mt-1 text-[11.5px] text-[#d92550]">{text}</p> : null);

  return (
    <div>
      <div className="bg-white/55 px-6 sm:px-7 py-5 border-b border-black/[0.03]">
        <h1 className="text-[19px] font-normal text-[#495057] leading-snug">Settings</h1>
        <p className="text-[13px] text-[#868e96] mt-0.5">Manage your profile, appearance and preferences.</p>
      </div>

      <div className="p-6 sm:p-7 grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        {/* Profile */}
        <Section icon={User} title="Profile" description="This is how you appear across the dashboard.">
          <form onSubmit={saveProfile} noValidate className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold text-[#495057] mb-1">Full name</label>
              <input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className={`${inputCls} ${profileErrors.name ? badBorder : okBorder}`}
              />
              <Err text={profileErrors.name} />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#495057] mb-1">Job title</label>
              <input
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                className={`${inputCls} ${profileErrors.role ? badBorder : okBorder}`}
              />
              <Err text={profileErrors.role} />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#495057] mb-1">Email</label>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className={`${inputCls} ${profileErrors.email ? badBorder : okBorder}`}
              />
              <Err text={profileErrors.email} />
            </div>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={!profileDirty}
                className="h-[36px] px-4 rounded-[4px] bg-[#3f6ad8] hover:bg-[#2b55c4] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" /> Save changes
              </button>
              {profileDirty && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(profile);
                    setProfileErrors({});
                  }}
                  className="text-[12.5px] text-[#6c757d] hover:text-[#3f6ad8] cursor-pointer"
                >
                  Discard
                </button>
              )}
            </div>
          </form>
        </Section>

        {/* Appearance */}
        <Section icon={Palette} title="Appearance" description="Colours and layout. Changes apply instantly.">
          <div className="space-y-5">
            <div>
              <div className="text-[12px] font-semibold text-[#495057] mb-2">Header colour</div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {HEADER_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setHeaderTheme(t)}
                    title={t.label}
                    aria-pressed={headerTheme.id === t.id}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-[4px] border transition-all cursor-pointer ${
                      headerTheme.id === t.id
                        ? 'border-[#3f6ad8] bg-[#e0f3ff]/40'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-full ${t.swatchClass}`} />
                    <span className="text-[10.5px] text-[#6c757d] leading-tight text-center">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[12px] font-semibold text-[#495057] mb-2">Sidebar colour</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SIDEBAR_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSidebarTheme(t)}
                    aria-pressed={sidebarTheme.id === t.id}
                    className={`flex items-center gap-2 p-2 rounded-[4px] border text-left transition-all cursor-pointer ${
                      sidebarTheme.id === t.id
                        ? 'border-[#3f6ad8] bg-[#e0f3ff]/40'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full shrink-0 ${t.swatchClass}`} />
                    <span className="text-[11px] text-[#6c757d] leading-tight">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-3">
              <Row title="Compact sidebar" desc="Show icons only to save space (desktop).">
                <Toggle checked={sidebarCollapsed} onChange={setSidebarCollapsed} label="Compact sidebar" />
              </Row>
              <button
                type="button"
                onClick={() => {
                  resetAppearance();
                  showToast('Appearance reset', 'Default colours restored.');
                }}
                className="inline-flex items-center gap-1.5 text-[12.5px] text-[#6c757d] hover:text-[#3f6ad8] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset to defaults
              </button>
            </div>
          </div>
        </Section>

        {/* Dashboard */}
        <Section
          icon={LayoutDashboard}
          title="Dashboard"
          description="Choose what appears on your dashboard."
        >
          <Row title="Active users table" desc="Show the extra table below the reports.">
            <Toggle checked={showExtraWidgets} onChange={setShowExtraWidgets} label="Active users table" />
          </Row>
        </Section>

        {/* Notifications */}
        <Section icon={Bell} title="Notifications" description="Choose how you want to be notified.">
          <div className="divide-y divide-gray-100">
            {NOTIF_OPTIONS.map((o) => (
              <Row key={o.key} title={o.label} desc={o.desc}>
                <Toggle
                  checked={notifs[o.key]}
                  onChange={(v) => {
                    setNotifs({ ...notifs, [o.key]: v });
                  }}
                  label={o.label}
                />
              </Row>
            ))}
          </div>
        </Section>

        {/* Security — password change is UI-only; wire savePassword to POST /api/admin/change-password when ready */}
        <Section icon={Lock} title="Security" description="Change your password.">
          <form onSubmit={savePassword} noValidate className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold text-[#495057] mb-1">Current password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={pw.current}
                  onChange={(e) => setPw({ ...pw, current: e.target.value })}
                  autoComplete="current-password"
                  className={`${inputCls} pr-10 ${pwErrors.current ? badBorder : okBorder}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? 'Hide passwords' : 'Show passwords'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#adb5bd] hover:text-[#495057] cursor-pointer"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <Err text={pwErrors.current} />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#495057] mb-1">New password</label>
              <input
                type={showPw ? 'text' : 'password'}
                value={pw.next}
                onChange={(e) => setPw({ ...pw, next: e.target.value })}
                autoComplete="new-password"
                className={`${inputCls} ${pwErrors.next ? badBorder : okBorder}`}
              />
              <Err text={pwErrors.next} />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#495057] mb-1">Confirm new password</label>
              <input
                type={showPw ? 'text' : 'password'}
                value={pw.confirm}
                onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
                autoComplete="new-password"
                className={`${inputCls} ${pwErrors.confirm ? badBorder : okBorder}`}
              />
              <Err text={pwErrors.confirm} />
            </div>

            <button
              type="submit"
              className="h-[36px] px-4 rounded-[4px] bg-[#343a40] hover:bg-[#23272b] text-white text-[12.5px] font-medium cursor-pointer"
            >
              Update password
            </button>
          </form>
        </Section>

        {/* Session */}
        <Section icon={LogOut} title="Session" description="Sign out of this device.">
          <Row title={profile.name} desc={profile.email}>
            <button
              type="button"
              onClick={signOut}
              className="h-[36px] px-4 rounded-[4px] border border-[#d92550] text-[#d92550] hover:bg-[#d92550] hover:text-white text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign out
            </button>
          </Row>
        </Section>
      </div>
    </div>
  );
}
