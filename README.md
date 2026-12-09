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
