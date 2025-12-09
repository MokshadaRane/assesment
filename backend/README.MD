# Backend Setup — Retail Sales Management System

## 📌 Overview
This backend provides APIs for search, filtering, sorting, and pagination over a large sales dataset.  
Built using **Node.js**, **Express**, and **MySQL**. It includes dynamic SQL building to support multi-condition queries.

---

## 🛠 Requirements
- Node.js v18+
- MySQL / XAMPP
- npm

---

## 📁 Folder Structure
```

backend/
├── src/
│   ├── controllers/
│   │     └── salesController.js
│   ├── services/
│   │     └── salesService.js
│   ├── routes/
│   │     └── salesRoutes.js
│   ├── utils/
│   │     └── db.js
│   └── index.js
├── package.json
└── README.md

````

---

## ⚙️ Setup Instructions

### 1️⃣ Install dependencies
```bash
cd backend
npm install
````

### 2️⃣ Create `.env` file

```
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=truestate_sales
DB_PORT=3306
```

### 3️⃣ Start backend

```bash
node src/index.js
```

Runs on:
👉 `http://localhost:4000`

---

## 🔌 API Routes

### `GET /api/sales`

Returns filtered, sorted, paginated sales data.

### `GET /api/sales/filters`

Returns filter dropdown options.

---

## 🎉 Backend is ready!

````