# Products Management Module

## Overview
This is a CMS to manage products using Next.js (frontend), Express.js (backend), and MySQL (database).  
It supports:
- Add/Edit/Delete Products
- Soft Delete
- Publish products to live page
- Audit trail (created_by, updated_by, timestamps)

## Folder Structure
product-management-module/
├─ backend/
├─ frontend/
├─ database.sql
├─ README.md



## Setup Instructions

### Fill in your DB credentials in .env

### 1. Database
- Run MySQL
- Execute `database.sql`:
```
sql
mysql -u root -p < database.sql
```

### 2. Backend
```
cd backend
npm install
cp .env.example .env
node server.js
```


### 3. Frontend
```
cd frontend
npm install
npm run dev
```

