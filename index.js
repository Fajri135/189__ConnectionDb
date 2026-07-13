const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Konfigurasi koneksi PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'mahasiswa',
    password: 'F1R4_RiF4',
});

app.use(express.json());

// Endpoint GET /api/biodata yang tadi tidak ditemukan
app.get('/api/biodata', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, nama, nim, kelas FROM biodata');
        
        res.status(200).json({
            status: 'success',
            message: 'Berhasil mengambil data mahasiswa',
            data: result.rows
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada koneksi database'
        });
    }
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});