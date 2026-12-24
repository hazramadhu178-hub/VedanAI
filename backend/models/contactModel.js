import pool from '../config/db.js';

export async function saveContactInquiry({ name, email, company, phone, service, message, formSource }) {
    const [result] = await pool.execute(
        `INSERT INTO contact_inquiries (name, email, company, phone, service, message, form_source)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [name, email, company || null, phone || null, service, message, formSource]
    );
    return result.insertId;
}

export async function getAllInquiries() {
    const [rows] = await pool.execute(
        'SELECT * FROM contact_inquiries ORDER BY created_at DESC'
    );
    return rows;
}

export async function markInquiryRead(id) {
    await pool.execute('UPDATE contact_inquiries SET is_read = 1 WHERE id = ?', [id]);
}

export async function toggleInquiryStar(id) {
    await pool.execute('UPDATE contact_inquiries SET is_starred = NOT is_starred WHERE id = ?', [id]);
}

export async function deleteInquiry(id) {
    const [result] = await pool.execute('DELETE FROM contact_inquiries WHERE id = ?', [id]);
    return result.affectedRows > 0;
}
