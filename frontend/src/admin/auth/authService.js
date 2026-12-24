const API_URL = (
    import.meta.env.VITE_API_URL || 'https://vedanai-backend.onrender.com'
).replace(/\/$/, '');

const SESSION_FLAG = 'admin_session_active';
const canUseStorage = typeof sessionStorage !== 'undefined';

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

    if (canUseStorage) sessionStorage.setItem(SESSION_FLAG, '1');
}

/** Sign out — backend clears the cookie, we clear the flag. */
export async function logout() {
    if (canUseStorage) sessionStorage.removeItem(SESSION_FLAG);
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
    if (!canUseStorage) return false;
    return sessionStorage.getItem(SESSION_FLAG) === '1';
}
