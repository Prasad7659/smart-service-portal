# 🚀 Smart Service Portal  
### **AI-Powered Full-Stack Task & Workflow Management System**

A complete **enterprise-grade full-stack application** built with **React, Spring Boot, MySQL, n8n**, and an integrated **AI chatbot**.  
This project demonstrates modern development best practices, end-to-end architecture, secure authentication, automation workflows, and AI-powered features.

🔄 Status: Work in Progress 🚧(WIP) — modules are being actively developed.
🚀 Currently building & iterating. Stay tuned!

---

## 🌟 Features

### ✅ **Core Features**
- 🔐 **JWT Authentication** (Login, Register, Role-based access)
- 📋 **Task Management** (CRUD operations)
- 🤖 **AI Chatbot Integration** (OpenAI / Local LLM)
- 🔄 **n8n Workflow Automation**
- 🔒 **Secure Backend Architecture**
- 📊 **Dashboard with Tasks + Chatbot**
- 📬 **Automated Email & Notification Workflows**
- 🌐 **Clean REST API Architecture**

---

## 🏛️ System Architecture
```
┌─────────────────────┐      ┌─────────────────────┐
│     React Frontend   │ ⇆→→  │  Spring Boot APIs   │
└─────────────────────┘      └─────────────────────┘
            ↑                          ↓
            │                          ↓
            │                 ┌─────────────────────┐
            │                 │      MySQL DB       │
            │                 └─────────────────────┘
            │                          ↓
            │                      Webhooks
            │                          ↓
            │                 ┌─────────────────────┐
            │                 │        n8n          │
            │                 └─────────────────────┘
            │                          ↓
            │                 ┌─────────────────────┐
            └────────────────→│   AI Chatbot (LLM)  │
                              └─────────────────────┘
```

---

## 🧩 Tech Stack

### **Frontend**
- React  
- React Router  
- Axios  
- Context API  
- TailwindCSS / MUI  

### **Backend**
- Spring Boot  
- Spring Security  
- JWT Auth  
- Hibernate JPA  

### **Database**
- MySQL  

### **AI**
- OpenAI API / Local LLM  

### **Automation**
- n8n workflows  

---

## 📁 Project Structure (Frontend)

```
frontend/
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   └── index.js
```

---

## 📁 Project Structure (Backend – Spring Boot)

```
backend/
├── controller/
├── service/
├── repository/
├── model/
├── dto/
├── config/
└── util/
```

---

## 🗂️ Database Design

### **Users Table**
- id (PK)  
- username  
- email  
- password  
- role  
- created_at  

### **Tasks Table**
- id (PK)  
- title  
- description  
- status  
- created_by (FK)  
- created_at  

---

## 🛠️ Installation

### 1️⃣ Clone the Repo
```bash
git clone https://github.com/your-username/smart-service-portal.git
cd smart-service-portal
```

---

## 🖥️ Frontend Setup
```bash
cd frontend
npm install
npm start
```

---

## 🔧 Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

---

## 🗄️ MySQL Setup
```sql
CREATE DATABASE smart_portal_db;
```

---

## 🤖 n8n Setup
```bash
npm install -g n8n
n8n start
```

---

## 📡 API Overview

| Method | Endpoint                | Description      |
|--------|-------------------------|------------------|
| POST   | `/api/auth/login`       | Login            |
| POST   | `/api/auth/register`    | Register         |
| GET    | `/api/tasks`            | Get tasks        |
| POST   | `/api/tasks`            | Create task      |
| POST   | `/api/chatbot/query`    | Ask AI bot       |
| POST   | `/api/workflow/trigger` | Trigger workflow |

---

## 🚀 Future Enhancements
- WebSockets  
- Admin Dashboard  
- File uploads  
- Redis caching  
- Docker deployment  

---

## 🤝 Contributing
Pull requests are welcome!

---

## ⭐ Support  
If you like this project, please give it a ⭐ on GitHub!

