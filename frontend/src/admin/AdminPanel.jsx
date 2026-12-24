import { useState, useEffect, useRef } from 'react';
import { LoginPage } from './auth/LoginPage';
import { AdminApp } from './AdminApp';
import { login, logout, checkSession } from './auth/authService';

const SESSION_MS = 60 * 60 * 1000;       // 1 hour
const WARN_MS    = 55 * 60 * 1000;       // warn at 55 min

export function AdminPanel() {
    const [authed, setAuthed]   = useState(null); // null = checking
    const [warning, setWarning] = useState(false);
    const logoutTimer = useRef(null);
    const warnTimer   = useRef(null);

    const clearTimers = () => {
        clearTimeout(logoutTimer.current);
        clearTimeout(warnTimer.current);
    };

    const startTimers = () => {
        clearTimers();
        warnTimer.current   = setTimeout(() => setWarning(true),  WARN_MS);
        logoutTimer.current = setTimeout(() => handleLogout(true), SESSION_MS);
    };

    const handleLogin = async (email, password) => {
        await login(email, password);
        setAuthed(true);
        setWarning(false);
        startTimers();
    };

    const handleLogout = async (expired = false) => {
        clearTimers();
        await logout();
        setAuthed(false);
        setWarning(false);
        if (expired) {
            alert('Your session has expired. Please log in again.');
        }
    };

    // On mount, verify if an existing cookie session is still valid
    useEffect(() => {
        checkSession().then((valid) => {
            setAuthed(valid);
            if (valid) startTimers();
        });
        return clearTimers;
    }, []);

    if (authed === null) return null; // brief loading state

    return authed ? (
        <>
            {warning && (
                <div
                    style={{
                        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
                        background: '#f7b924', color: '#3b2f00',
                        textAlign: 'center', padding: '10px 16px', fontSize: 13, fontWeight: 600,
                    }}
                >
                    Your session will expire in 5 minutes.{' '}
                    <button
                        onClick={() => { setWarning(false); startTimers(); }}
                        style={{ marginLeft: 12, textDecoration: 'underline', cursor: 'pointer', background: 'none', border: 'none', fontWeight: 700 }}
                    >
                        Stay logged in
                    </button>
                </div>
            )}
            <AdminApp onSignOut={() => handleLogout(false)} />
        </>
    ) : (
        <LoginPage onLogin={handleLogin} />
    );
}

export default AdminPanel;
