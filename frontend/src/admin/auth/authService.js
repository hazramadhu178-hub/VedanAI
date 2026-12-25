const API_URL = (
    import.meta.env.VITE_API_URL || 'https://vedanai-backend.onrender.com'
).replace(/\/$/, '');

const TOKEN_KEY = 'admin_token';

export function getToken() {
    return sessionStorage.getItem(TOKEN_KEY);
}

export async function login(email, password) {
    const res = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw new Error(data.message || 'Incorrect email or password.');
    }

    sessionStorage.setItem(TOKEN_KEY, data.token);
}

export function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
}

export function checkSession() {
    const token = getToken();
    if (!token) return false;
    try {
        const { exp } = JSON.parse(atob(token.split('.')[1]));
        return Date.now() < exp * 1000;
    } catch {
        return false;
    }
}
