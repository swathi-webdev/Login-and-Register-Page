# 🔐 React Authentication App (Register & Login)

A fully functional authentication system built using **React + Vite**, featuring user registration, login, API integration, and protected routes.

---

## 🚀 Features

* ✅ User Registration with Form Validation
* ✅ Login Authentication
* ✅ Firebase API Integration
* ✅ Error Handling & Validation Messages
* ✅ Loading Spinner for API Requests
* ✅ Protected Dashboard (Route Guarding)
* ✅ Local Storage Authentication Handling
* ✅ Clean UI with Responsive Design

---

## 🛠️ Tech Stack

* **Frontend:** React JS (Vite)
* **Styling:** CSS / Bootstrap
* **Routing:** React Router DOM
* **API Handling:** Axios
* **Authentication:** Firebase API
* **State Management:** useState, useEffect

---

## 📂 Project Structure

```
src/
│── components/
│── pages/
│   ├── RegisterPage.jsx
│   ├── LoginPage.jsx
│   ├── Dashboard.jsx
│── services/
│   ├── Api.js
│   ├── Auth.js
│   ├── Storage.js
│── App.jsx
│── main.jsx
```

---

## 🔑 Key Functionalities

### 🔹 Register Page

* Form input handling
* Validation (email, password)
* API request for user creation
* Loading spinner and error display

### 🔹 Login Page

* User authentication via API
* Error handling
* State management for user data

### 🔹 Security

* Protected routes (Dashboard access blocked without login)
* Token stored in localStorage
* Authentication check using custom logic

---
