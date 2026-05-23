// =============================================
// Module kết nối MariaDB sử dụng Connection Pool
// =============================================
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:     process.env.DB_HOST || 'localhost',
  user:     process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'time_logger',
  port:     parseInt(process.env.DB_PORT, 10) || 3306,

  // Cấu hình Connection Pool
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  timezone:           '+07:00',
});

module.exports = pool;
