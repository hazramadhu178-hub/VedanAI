import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import 'dotenv/config';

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

    res.json({ success: true, token });
}

export function adminMe(req, res) {
    res.json({ email: req.admin.email, role: req.admin.role });
}

export function adminLogout(req, res) {
    res.json({ success: true });
}
