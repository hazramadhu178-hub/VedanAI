# Admin panel

A complete admin area (login + dashboard + users + messages + settings) in a single, self-contained folder.
Plain JavaScript / JSX — no TypeScript needed.

```
admin/
├── index.js                  ← import { AdminPanel } from './admin'
├── AdminPanel.jsx            login gate: shows LoginPage, then the admin app
├── AdminApp.jsx              layout shell (header, sidebar, toasts, page routing)
├── admin.css                 fonts + the few custom CSS classes
├── pages/
│   ├── Dashboard.jsx
│   ├── Users.jsx
│   ├── Messages.jsx          Inbox tab + WhatsApp Sender tab
│   ├── Settings.jsx
│   ├── CreateBlog.jsx
│   ├── AddProject.jsx
│   └── index.js              page registry (sidebar id → page)
├── auth/
│   ├── LoginPage.jsx
│   └── authService.js        ← connect YOUR backend here
├── layouts/                  Header, Sidebar, ThemeCustomizerDrawer
├── components/               charts, mailbox, whatsapp/, icons
├── context/AdminContext.jsx  useAdmin() hook shared by all pages
├── config/navigation.js      sidebar menu
├── data/                     demo data (replace with API calls)
└── assets/                   login illustration
```

## Add it to your project

1. This admin area is integrated at `frontend/src/admin/` and is available at `/admin`.

2. **Install the project dependencies** from the repository root:

   ```bash
   npm install
   ```

3. **Tailwind CSS v4** is set up in `frontend/src/styles/global.css`.
   Tailwind v4 scans `src/` automatically, so the admin classes are picked up.
   _Using Tailwind v3?_ add `./src/admin/**/*.{js,jsx}` to `content` — and note a few
   class names (`shadow-xs`, `rounded-xs`) are v4 names.

4. **Render it** wherever you want the admin to appear:

   ```jsx
   import { AdminPanel } from './admin';

   // standalone
   <AdminPanel />

   // or with React Router
   <Route path="/admin" element={<AdminPanel />} />
   ```

Requirements: React 17+ (automatic JSX runtime — Vite, Create React App 4+, Next.js all work) and a
bundler that can import `.jpg` and `.css` files. Nothing outside this folder is imported, and nothing
global is changed (no `<body>` styles; fonts load from Google Fonts via `admin.css`).

> Inside the admin, page changes are kept in state, not in the URL — a browser refresh returns to the Dashboard.

## Connect your real login

The demo login accepts `alina.mclourd@architect.com` / `demo1234` and **has no real security**.
Open `auth/authService.js` and replace the body of these functions with calls to your API:

| function                | should…                                              |
| ----------------------- | ---------------------------------------------------- |
| `login(email, password)`| return `true` if valid, `false` if wrong credentials |
| `register(details)`     | create the account (throw an `Error` to show a message) |
| `requestPasswordReset()`| send the reset email                                 |
| `loginWithProvider()`   | handle Google / Microsoft sign-in                    |

`isSignedIn / startSession / endSession` only store a flag in the browser — swap them for your
real token or cookie handling. Also delete the "Demo" hint line in `LoginPage.jsx`.

## Add a new page

1. Create `pages/Reports.jsx` (use `const { showToast, navigate } = useAdmin();` for app state).
2. Register it in `pages/index.js`: `reports: Reports`.
3. Add it to the menu in `config/navigation.js`: `{ id: 'reports', label: 'Reports', Icon: BarChart }`.

## Good to know

- **Demo data:** users, emails, contacts and charts come from `data/` and the components — replace with API calls.
- **WhatsApp Sender → Cloud API** uses your access token directly from the browser. That's fine for
  testing; for production, send from your own server.
- **Stored in the browser (localStorage):** `admin-prefs`, `admin-profile`, `admin-users`,
  `admin-notifications`, `wa-contacts`, `wa-history`, `wa-cloud-config`, `architect-auth`.
