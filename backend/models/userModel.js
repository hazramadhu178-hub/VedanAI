import pool from '../config/db.js';

export async function getAllUsers() {
    const [rows] = await pool.execute('SELECT * FROM users ORDER BY created_at DESC');
    return rows;
}

export async function createUser({ name, email, role }) {
    const [result] = await pool.execute(
        `INSERT INTO users (name, email, role, status, joined)
         VALUES (?, ?, ?, 'pending', CURDATE())`,
        [name, email, role]
    );
    const [rows] = await pool.execute('SELECT * FROM users WHERE id = ?', [result.insertId]);
    return rows[0];
}

export async function updateUser(id, patch) {
    const allowed = ['role', 'status'];
    const fields = Object.keys(patch).filter(k => allowed.includes(k));
    if (fields.length === 0) return null;

    const sql = `UPDATE users SET ${fields.map(f => `${f} = ?`).join(', ')} WHERE id = ?`;
    await pool.execute(sql, [...fields.map(f => patch[f]), id]);

    const [rows] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0] ?? null;
}

export async function deleteUser(id) {
    const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
}
