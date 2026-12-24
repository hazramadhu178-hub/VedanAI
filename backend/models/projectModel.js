import pool from '../config/db.js';

export async function getAllProjects() {
    const [rows] = await pool.execute('SELECT * FROM projects ORDER BY created_at DESC');
    return rows;
}

export async function createProject({ name, description, due_date }) {
    const [result] = await pool.execute(
        'INSERT INTO projects (name, description, due_date) VALUES (?, ?, ?)',
        [name, description, due_date || null]
    );
    const [rows] = await pool.execute('SELECT * FROM projects WHERE id = ?', [result.insertId]);
    return rows[0];
}

export async function deleteProject(id) {
    const [result] = await pool.execute('DELETE FROM projects WHERE id = ?', [id]);
    return result.affectedRows > 0;
}
