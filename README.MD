# Retail Sales Management System — TruEstate Assignment

## 1. Overview
A full-stack sales management system enabling search, multi-filtering, sorting, and pagination on large structured data.  
Built using **Next.js**, **Node.js**, and **MySQL**, following a clean modular architecture.

---

## 2. Tech Stack
- **Frontend:** Next.js, Axios  
- **Backend:** Node.js, Express  
- **Database:** MySQL  
- **Styling:** CSS  

---

## 3. Search Implementation Summary
- Search on `customer_name` and `phone_number`
- Case-insensitive partial matching using SQL `LIKE '%term%'`
- Works alongside filters, sort & pagination

---

## 4. Filter Implementation Summary
Filters supported:
- Region  
- Gender  
- Product Category  
- Payment Method  
- Tags  
- Age Range  
- Date Range  

Dynamic SQL `WHERE` clause building ensures all filters combine safely.

---

## 5. Sorting Implementation Summary
Sortable fields:
- date  
- quantity  
- customer_name  

Uses SQL `ORDER BY column ASC|DESC` with safe whitelisting.

---

## 6. Pagination Summary
- Page size: 10  
- SQL pagination:  
````

LIMIT pageSize OFFSET (page - 1) * pageSize

````
- Pagination persists across search/filter/sort

---

## 7. Setup Instructions

### Backend
```bash
cd backend
npm install
node src/index.js
````

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open UI:
👉 [http://localhost:3000](http://localhost:3000)

---

