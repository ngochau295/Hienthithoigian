-- =============================================
-- Script khởi tạo Database và Table
-- Chạy script này trong MariaDB trước khi khởi động ứng dụng
-- =============================================

-- Tạo Database
CREATE DATABASE IF NOT EXISTS time_logger
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Sử dụng Database vừa tạo
USE time_logger;

-- Tạo Table lưu vết thời gian
CREATE TABLE IF NOT EXISTS time_logs (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL DEFAULT '',
  log_time  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Nếu table đã tồn tại, thêm cột full_name (bỏ qua nếu đã có)
-- ALTER TABLE time_logs ADD COLUMN full_name VARCHAR(100) NOT NULL DEFAULT '' AFTER id;
