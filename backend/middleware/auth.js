import jwt from 'jsonwebtoken';

export function authMiddleware(req, res, next) {
    const token = req.cookies?.admin_token ?? null;

    if (!token) {
        return res.status(401).json({ message: 'Authentication required.' });
    }

    try {
        req.admin = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ message: 'Invalid or expired session. Please log in again.' });
    }
}
