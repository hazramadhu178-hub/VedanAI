import pool from '../config/db.js';

export async function getAllPosts() {
    const [rows] = await pool.execute('SELECT * FROM blog_posts ORDER BY created_at DESC');
    return rows;
}

export async function createPost({ title, content }) {
    const [result] = await pool.execute(
        'INSERT INTO blog_posts (title, content, published) VALUES (?, ?, 1)',
        [title, content]
    );
    const [rows] = await pool.execute('SELECT * FROM blog_posts WHERE id = ?', [result.insertId]);
    return rows[0];
}

export async function deletePost(id) {
    const [result] = await pool.execute('DELETE FROM blog_posts WHERE id = ?', [id]);
    return result.affectedRows > 0;
}
