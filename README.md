# VedanAI

## Setup

Install the frontend and backend workspaces from the repository root:

```bash
npm install
```

Start the frontend and backend together:

```bash
npm run dev --workspace frontend
```

## Structure

- `frontend/` contains the public React app and `/admin` area.
- `frontend/src/services/api.js` contains frontend API calls.
- `backend/` contains the Express API, organized into config, controllers, routes, services, and utilities.

## Admin Panel

The admin area provides login, dashboard, users, messages, settings, blog creation, and project creation at `/admin`.

### Structure

```text
frontend/src/admin/
├── index.js
├── AdminPanel.jsx
├── AdminApp.jsx
├── pages/
├── auth/
├── layouts/
├── components/
├── context/
├── config/
└── data/
```

- `AdminPanel.jsx` handles the login gate and displays the admin application after authentication.
- `AdminApp.jsx` provides the layout shell and page routing.
- `pages/` contains Dashboard, Users, Messages, Settings, CreateBlog, and AddProject.
- `auth/` contains login and demo authentication helpers.
- `layouts/`, `components/`, `context/`, `config/`, and `data/` contain the shared UI and application state.

### Demo Login



This login is for demonstration only and provides no real security. Replace the functions in
`frontend/src/admin/auth/authService.js` with API calls and use server-managed sessions or secure
tokens for production.

### Adding an Admin Page

1. Create `frontend/src/admin/pages/Reports.jsx`.
2. Register it in `frontend/src/admin/pages/index.js`.
3. Add its menu entry in `frontend/src/admin/config/navigation.js`.

Inside admin pages, use `useAdmin()` from `frontend/src/admin/context/AdminContext.jsx` for shared
state and actions.

### Demo Data and Integrations

User records, notifications, chart data, mailbox data, and other demo content come from
`frontend/src/admin/data/` and admin components. Replace demo data with API calls for production use.

The WhatsApp Sender configuration uses the browser for testing. Production integrations should use
server-side credentials instead of exposing access tokens in the browser.
