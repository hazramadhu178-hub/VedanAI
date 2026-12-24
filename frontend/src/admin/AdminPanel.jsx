import { useState } from 'react';
import { LoginPage } from './auth/LoginPage';
import { AdminApp } from './AdminApp';
import { isSignedIn, startSession, endSession } from './auth/authService';
/**
 * The whole admin area in one component:
 * shows the login page until the user signs in, then the admin dashboard.
 *
 *   <AdminPanel />
 */
export function AdminPanel() {
  const [authed, setAuthed] = useState(isSignedIn);
  const handleLogin = (token, remember) => {
    startSession(token, remember);
    setAuthed(true);
  };
  const handleLogout = () => {
    endSession();
    setAuthed(false);
  };
  return authed ? <AdminApp onSignOut={handleLogout} /> : <LoginPage onLogin={handleLogin} />;
}
export default AdminPanel;
