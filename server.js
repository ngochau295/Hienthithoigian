// =============================================
// Server chính - Express Application
// =============================================
require('dotenv').config();

const express = require('express');
const path    = require('path');
const pool    = require('./db');

const app  = express();
const PORT = parseInt(process.env.PORT, 10) || 3000;

// --- Middleware ---
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- API Routes ---

/**
 * POST /api/log-time
 * Ghi nhận thời gian hiện tại vào database
 */
app.post('/api/log-time', async (req, res) => {
  try {
    const { full_name } = req.body;

    // Validate full_name
    if (!full_name || typeof full_name !== 'string' || full_name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập họ tên!',
      });
    }

    const trimmedName = full_name.trim().substring(0, 100);

    const [result] = await pool.execute(
      'INSERT INTO time_logs (full_name, log_time) VALUES (?, NOW())',
      [trimmedName]
    );

    // Truy vấn lại bản ghi vừa insert để trả về cho client
    const [rows] = await pool.execute(
      'SELECT * FROM time_logs WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Đã ghi nhận thời gian thành công!',
      data: rows[0],
    });
  } catch (error) {
    console.error('❌ Lỗi khi ghi nhận thời gian:', error.message);
    res.status(500).json({
      success: false,
      message: 'Lỗi server! Không thể ghi nhận thời gian.',
    });
  }
});

/**
 * GET /api/logs
 * Lấy danh sách 20 bản ghi gần nhất
 */
app.get('/api/logs', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM time_logs ORDER BY id DESC LIMIT 20'
    );

    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('❌ Lỗi khi truy vấn logs:', error.message);
    res.status(500).json({
      success: false,
      message: 'Lỗi server! Không thể lấy dữ liệu.',
    });
  }
});

// --- Khởi động server ---
app.listen(PORT, () => {
  console.log(`\n🚀 Server đang chạy tại:  http://localhost:${PORT}`);
  console.log(`📦 Database:              ${process.env.DB_NAME}@${process.env.DB_HOST}:${process.env.DB_PORT}\n`);
});
