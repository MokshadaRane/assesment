# Architecture Document — Retail Sales Management System

---

# 🏗 1. Backend Architecture

## ▶ Tech Stack
- Node.js  
- Express.js  
- MySQL  

## ▶ Layered Architecture

### **1. Controllers**
- Handle incoming requests  
- Parse filter/search/sort query params  
- Pass data to service layer  
- Send JSON response back

### **2. Services**
- Build dynamic SQL conditions  
- Merge:
  - search
  - multiple filters
  - sorting
  - pagination  
- Execute database queries

### **3. Database Layer**
- MySQL connection pool (`mysql2/promise`)  
- Handles SQL execution and connection reuse

---

# 🖥 2. Frontend Architecture

## ▶ Tech Stack
- Next.js  
- React Hooks  
- Axios  

## ▶ Components
- SearchBar  
- FilterPanel  
- SortDropdown  
- SalesTable  
- Pagination  

## ▶ Pages
- `/pages/index.jsx` → main dashboard

---

# 🔄 3. Data Flow Diagram

````

User → Search/Filter/Sort Change
↓
Frontend State Updates
↓
Axios → Backend API Request
↓
Controller → Service → SQL Query
↓
MySQL Returns Data
↓
Service Processes → Controller
↓
Frontend Receives JSON
↓
React Renders Updated Table

```

---

# 📁 4. Folder Structure

```

root/
├── backend/
│     ├── src/
│     │     ├── controllers/
│     │     ├── services/
│     │     ├── routes/
│     │     ├── utils/
│     │     └── index.js
├── frontend/
│     ├── src/
│     │     ├── components/
│     │     ├── pages/
│     │     ├── services/
│     │     ├── styles/
├── docs/
│     └── architecture.md
└── README.md

```

---

# 🧩 5. Module Responsibilities

## Backend
| Module | Responsibility |
|--------|---------------|
| controllers | Handle routes, request parsing |
| services | Build SQL, merge filters/sort/pagination |
| routes | URL → controller mapping |
| utils/db.js | DB connection pool |

## Frontend
| Module | Responsibility |
|--------|---------------|
| components | UI widgets |
| pages | Screens |
| services | API communication |
| styles | Layout & visual design |

---

# 📌 6. Diagrams

## 🖥 System Architecture
Below is the system-level architecture diagram:

![System Architecture](./system-architecture.png)

---

## 🔄 Data Flow Diagram
This diagram shows the flow from frontend → backend → database → frontend:

![Data Flow Diagram](./data-flow.png)

---


