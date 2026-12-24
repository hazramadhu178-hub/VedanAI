const API_URL = (
  import.meta.env.VITE_API_URL || 'https://vedanai-backend.onrender.com'
).replace(/\/$/, '');

const TOKEN_KEY = 'architect-auth-token';
const REMEMBER_KEY = 'architect-auth-remember';

/** Sign in with email + password. Throws on failure. */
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

  return data.token;
}

/** Returns the stored JWT token, or null. */
export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || null;
  } catch {
    return null;
  }
}

export function isSignedIn() {
  const token = getToken();
  if (!token) return false;

  // Check expiry from JWT payload without a library
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

/** remember = true keeps the token after the browser closes. */
export function startSession(token, remember) {
  try {
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
    (remember ? localStorage : sessionStorage).setItem(REMEMBER_KEY, '1');
  } catch {
    /* storage unavailable */
  }
}

export function endSession() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REMEMBER_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REMEMBER_KEY);
  } catch {
    /* storage unavailable */
  }
}
