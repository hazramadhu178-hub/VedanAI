const API_URL = (
    import.meta.env.VITE_API_URL || 'https://vedanai-backend.onrender.com'
).replace(/\/$/, '');

/** Sign in — backend sets HttpOnly cookie on success. */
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
}

/** Sign out — backend clears the cookie. */
export async function logout() {
    await fetch(`${API_URL}/api/admin/logout`, {
        method: 'POST',
        credentials: 'include',
    }).catch(() => {});
}

/**
 * Check if the session cookie is still valid.
 * Uses a dedicated lightweight endpoint — no noisy 401s on /api/users.
 */
export async function checkSession() {
    try {
        const res = await fetch(`${API_URL}/api/admin/me`, {
            method: 'GET',
            credentials: 'include',
        });
        return res.ok;
    } catch {
        return false;
    }
}
