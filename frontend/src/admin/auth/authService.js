const API_URL = (
    import.meta.env.VITE_API_URL || 'https://vedanai-backend.onrender.com'
).replace(/\/$/, '');

const SESSION_FLAG = 'admin_session_active';

/** Sign in — backend sets HttpOnly cookie, we set a sessionStorage flag. */
export async function login(email, password) {
    const res = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(data.message || 'Incorrect email or password.');
    }

    // Mark session active — cleared automatically when tab/browser closes
    sessionStorage.setItem(SESSION_FLAG, '1');
}

/** Sign out — backend clears the cookie, we clear the flag. */
export async function logout() {
    sessionStorage.removeItem(SESSION_FLAG);
    await fetch(`${API_URL}/api/admin/logout`, {
        method: 'POST',
        credentials: 'include',
    }).catch(() => {});
}

/**
 * Returns true if the session flag is set.
 * No network request — avoids noisy 401s in the console on page load.
 * The HttpOnly cookie is the real auth guard on every API call.
 */
export function checkSession() {
    return sessionStorage.getItem(SESSION_FLAG) === '1';
}
