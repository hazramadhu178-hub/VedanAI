import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import 'dotenv/config';

const COOKIE_NAME = 'admin_token';
const COOKIE_MAX_AGE = 60 * 60 * 1000; // 1 hour in ms
const isProd = process.env.NODE_ENV === 'production'
    || !!process.env.RENDER
    || !!process.env.RAILWAY_ENVIRONMENT
    || process.env.PORT === '10000'; // Render default port

export async function adminLogin(req, res) {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    const isEmailMatch = email.trim().toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase();
    const isPasswordMatch =
        isEmailMatch && (await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH));

    if (!isEmailMatch || !isPasswordMatch) {
        return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    const token = jwt.sign(
        { email: process.env.ADMIN_EMAIL, role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    res.cookie(COOKIE_NAME, token, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
        maxAge: COOKIE_MAX_AGE,
    });

    res.json({ success: true });
}

export function adminMe(req, res) {
    res.json({ email: req.admin.email, role: req.admin.role });
}

export function adminLogout(req, res) {
    res.clearCookie(COOKIE_NAME, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? 'none' : 'lax',
    });
    res.json({ success: true });
}
