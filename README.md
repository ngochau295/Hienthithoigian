# ⏰ Time Logger — Ghi nhận thời gian

Ứng dụng web hiển thị đồng hồ thời gian thực và lưu vết thời gian vào cơ sở dữ liệu MariaDB.

## 📁 Cấu trúc thư mục

```
Web-1-Hienthithoigian/
├── database/
│   └── init.sql          # Script khởi tạo DB & Table
├── public/
│   ├── index.html        # Giao diện chính
│   ├── style.css         # Định kiểu CSS
│   └── app.js            # JavaScript client-side
├── .env                  # Biến môi trường (không commit)
├── .env.example          # Mẫu biến môi trường
├── .gitignore
├── db.js                 # Module kết nối MariaDB (Connection Pool)
├── server.js             # Server Express chính
├── package.json
└── README.md
```

## 🚀 Hướng dẫn thiết lập

### 1. Yêu cầu hệ thống

- **Node.js** >= 18.x
- **MariaDB** >= 10.6 (hoặc MySQL >= 8.0)

### 2. Khởi tạo Database

Mở MariaDB client và chạy script SQL:

```bash
mysql -u root -p < database/init.sql
```

Hoặc copy nội dung file `database/init.sql` và paste vào MariaDB client.

### 3. Cấu hình biến môi trường

Chỉnh sửa file `.env` với thông tin của bạn:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=mat_khau_cua_ban
DB_NAME=time_logger
DB_PORT=3306
```

### 4. Cài đặt dependencies

```bash
npm install
```

### 5. Chạy ứng dụng

```bash
npm start
```

Mở trình duyệt tại: **http://localhost:3000**

## 📡 API Endpoints

| Method | Endpoint         | Mô tả                              |
|--------|------------------|-------------------------------------|
| POST   | `/api/log-time`  | Ghi nhận thời gian hiện tại vào DB  |
| GET    | `/api/logs`      | Lấy 20 bản ghi gần nhất            |

## 🛠️ Công nghệ

- **Backend:** Node.js + Express
- **Frontend:** HTML + CSS + JavaScript thuần
- **Database:** MariaDB (mysql2 driver + Connection Pool)
- **Config:** dotenv
