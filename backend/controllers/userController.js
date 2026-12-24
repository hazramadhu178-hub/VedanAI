import { getAllUsers, createUser, updateUser, deleteUser } from '../models/userModel.js';

export async function listUsers(req, res) {
    try {
        const users = await getAllUsers();
        res.json(users);
    } catch (err) {
        console.error('listUsers error:', err);
        res.status(500).json({ message: 'Failed to fetch users.' });
    }
}

export async function addUser(req, res) {
    const { name, email, role } = req.body ?? {};
    if (!name?.trim() || !email?.trim() || !role) {
        return res.status(400).json({ message: 'name, email and role are required.' });
    }
    try {
        const user = await createUser({ name: name.trim(), email: email.trim().toLowerCase(), role });
        res.status(201).json(user);
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'A user with this email already exists.' });
        }
        console.error('addUser error:', err);
        res.status(500).json({ message: 'Failed to create user.' });
    }
}

export async function patchUser(req, res) {
    const { id } = req.params;
    const { role, status } = req.body ?? {};
    try {
        const user = await updateUser(id, { role, status });
        if (!user) return res.status(404).json({ message: 'User not found.' });
        res.json(user);
    } catch (err) {
        console.error('patchUser error:', err);
        res.status(500).json({ message: 'Failed to update user.' });
    }
}

export async function removeUser(req, res) {
    const { id } = req.params;
    try {
        const deleted = await deleteUser(id);
        if (!deleted) return res.status(404).json({ message: 'User not found.' });
        res.json({ success: true });
    } catch (err) {
        console.error('removeUser error:', err);
        res.status(500).json({ message: 'Failed to delete user.' });
    }
}
