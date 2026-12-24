import pool from '../config/db.js';

const migration = `
  ALTER TABLE contact_inquiries
    ADD COLUMN IF NOT EXISTS is_read    TINYINT(1) NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS is_starred TINYINT(1) NOT NULL DEFAULT 0;
`;

try {
    await pool.execute(migration);
    console.log('Migration 002 applied successfully.');
} catch (err) {
    if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('Columns already exist, skipping.');
    } else {
        console.error('Migration failed:', err.message);
    }
} finally {
    await pool.end();
}
