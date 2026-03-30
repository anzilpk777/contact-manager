# 📇 Contact Manager App (MERN)

## 📌 Project Overview

This is a full-stack Contact Manager application built using the MERN stack.
Users can register, log in, and manage their personal contacts securely.

### Features:

* User Authentication (JWT)
* Add, Edit, Delete Contacts
* Protected Routes
* REST API integration

---

## 🛠️ Technologies Used

### Frontend:

* React.js
* Axios
* React Router DOM

### Backend:

* Node.js
* Express.js
* MongoDB (Mongoose)

### Other Tools:

* JWT (Authentication)
* bcryptjs (Password hashing)

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://git@github.com:anzilpk777/contact-manager.git
cd your-repo
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm start
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev  
```

---

### 4. Open in browser

```
http://localhost:5173
```

---

## 📁 Folder Structure

```
project-root/
│
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── service/
│   │   └── App.jsx
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## 🚀 Deployment

* Frontend: Vercel / Netlify
* Backend: Render

---

## ✨ Author

Your Name
