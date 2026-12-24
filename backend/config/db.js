import mysql from 'mysql2/promise';
import 'dotenv/config';

const isProd = process.env.NODE_ENV === 'production'
    || !!process.env.RENDER
    || process.env.PORT === '10000';

const pool = mysql.createPool({
    host:     process.env.DB_HOST     || 'localhost',
    port:     Number(process.env.DB_PORT) || 3306,
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME     || 'vedanai',
    waitForConnections: true,
    connectionLimit: 10,
    // SSL required by most cloud MySQL providers (Railway, Aiven, PlanetScale)
    ssl: isProd ? { rejectUnauthorized: false } : undefined,
});

export default pool;
