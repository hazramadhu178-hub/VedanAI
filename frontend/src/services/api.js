
const API_URL = (
    import.meta.env.VITE_API_URL ||
    "https://vedanai-backend.onrender.com"
).replace(/\/$/, "");

// ── Contact ────────────────────────────────────────────────────────────────────

export const submitContact = async (formData, source) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 90000);
    let response;
    let responseBody;

    try {
        response = await fetch(`${API_URL}/api/contact`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...formData, source }),
            signal: controller.signal,
        });

        responseBody = await response.text();
    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error(
                "The request timed out. Please try again or email hello@vedanai.com."
            );
        }
        throw error;
    } finally {
        clearTimeout(timeoutId);
    }

    let result = {};
    if (responseBody) {
        try { result = JSON.parse(responseBody); } catch { result = {}; }
    }

    if (!response.ok) {
        throw new Error(
            result.message ||
            `Unable to send inquiry (server returned ${response.status}).`
        );
    }

    if (!result.success || !result.message) {
        throw new Error("The contact service returned an invalid response.");
    }

    return result;
};

// ── Admin helpers (Bearer token auth) ────────────────────────────────────────

import { getToken } from '../admin/auth/authService';

async function adminFetch(path, options = {}) {
    const token = getToken();
    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(options.headers ?? {}),
        },
    });
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
    return data;
}

// ── Users ──────────────────────────────────────────────────────────────────────

export const fetchUsers    = ()          => adminFetch('/api/users');
export const createUser    = (body)      => adminFetch('/api/users', { method: 'POST', body: JSON.stringify(body) });
export const updateUser    = (id, patch) => adminFetch(`/api/users/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
export const deleteUser    = (id)        => adminFetch(`/api/users/${id}`, { method: 'DELETE' });

// ── Blog ───────────────────────────────────────────────────────────────────────

export const fetchPosts    = ()          => adminFetch('/api/blog');
export const createPost    = (body)      => adminFetch('/api/blog', { method: 'POST', body: JSON.stringify(body) });
export const deletePost    = (id)        => adminFetch(`/api/blog/${id}`, { method: 'DELETE' });

// ── Projects ───────────────────────────────────────────────────────────────────

export const fetchProjects = ()          => adminFetch('/api/projects');
export const createProject = (body)      => adminFetch('/api/projects', { method: 'POST', body: JSON.stringify(body) });
export const deleteProject = (id)        => adminFetch(`/api/projects/${id}`, { method: 'DELETE' });

// ── Inbox (Contact Inquiries) ──────────────────────────────────────────────────

export const fetchInquiries   = ()    => adminFetch('/api/contact/inquiries');
export const markRead         = (id)  => adminFetch(`/api/contact/inquiries/${id}/read`, { method: 'PATCH' });
export const toggleStar       = (id)  => adminFetch(`/api/contact/inquiries/${id}/star`, { method: 'PATCH' });
export const deleteInquiry    = (id)  => adminFetch(`/api/contact/inquiries/${id}`, { method: 'DELETE' });
