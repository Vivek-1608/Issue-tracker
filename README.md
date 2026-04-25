# 🚀 Issue Tracker Backend

A simple backend service to manage issues. Built using **Node.js** and **Express**, with JSON file storage.

---

## 📌 Features

* Create a new issue
* Get all issues
* Update issue status
* Input validation & error handling
* Clean and modular code structure

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* UUID (for unique IDs)
* JSON file (for storage)

---

## 📂 Project Structure

```
src/
├── controllers/
├── routes/
├── services/
├── utils/
├── data/
│   └── issues.json
└── app.js
```

---

## ⚙️ Setup Instructions

1. Clone the repository

```
git clone <your-repo-link>
cd issue-tracker
```

2. Install dependencies

```
npm install
```

3. Run the server

```
npm run dev
```

Server will start at:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### 1️⃣ Create Issue

**POST** `/api/issues`

#### Request Body:

```json
{
  "title": "Login bug",
  "description": "User cannot login",
  "status": "OPEN" 
}
```

> Status is optional (defaults to OPEN)

#### Response:

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Login bug",
    "description": "User cannot login",
    "status": "OPEN",
    "createdAt": "2026-04-25T10:00:00.000Z"
  }
}
```

---

### 2️⃣ Get All Issues

**GET** `/api/issues`

#### Response:

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Login bug",
      "description": "User cannot login",
      "status": "OPEN",
      "createdAt": "2026-04-25T10:00:00.000Z"
    }
  ]
}
```

---

### 3️⃣ Update Issue Status

**PATCH** `/api/issues/:id`

#### Request Body:

```json
{
  "status": "CLOSED"
}
```

#### Response:

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Login bug",
    "description": "User cannot login",
    "status": "CLOSED",
    "createdAt": "2026-04-25T10:00:00.000Z",
    "updatedAt": "2026-04-25T11:00:00.000Z"
  }
}
```

---

## ⚠️ Validation Rules

* Title and Description are required
* Status must be one of:

  * OPEN
  * IN_PROGRESS
  * CLOSED

---

## ❌ Error Response Example

```json
{
  "success": false,
  "message": "Invalid status value"
}
```

---

## 🚀 How to Test

You can test APIs using:

* Postman
* Thunder Client (VS Code)
* cURL

---

## 📌 Notes

* Data is stored in `issues.json`
* No database setup required
* Designed for simplicity and clarity
