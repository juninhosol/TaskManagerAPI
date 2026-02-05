# 📋 Task Manager API (Full Stack)

A robust, end-to-end task management application. This project demonstrates proficiency in RESTful API architecture, relational data modeling, and modern reactive interface integration.

---

## 💻 About the Project

**Task Manager API** is a full-stack solution designed for seamless workflow control. The primary focus was implementing a scalable backend with Node.js and a high-performance interface using React + Vite, ensuring a fluid and consistent user experience.

## 🚀 Tech Stack

### **Backend**
* **Node.js & Express:** Core application logic and routing.
* **PostgreSQL:** Relational database for persistent storage.
* **Prisma ORM:** Data modeling and database migration management.
* **REST API:** Architecture following standard HTTP methods and status codes.

### **Frontend**
* **React (Vite):** Library for building a modular and fast UI.
* **Axios/Fetch:** Handling asynchronous API consumption.
* **Modern CSS:** Styled with a focus on usability and responsiveness.

## ✨ Key Features

- **Full CRUD Operations:** Complete flow for creating, reading, updating, and deleting tasks.
- **Data Persistence:** Reliable storage powered by PostgreSQL.
- **Schema Migrations:** Versioned database evolution using Prisma Migrate.
- **Error Handling:** Robust validation layer for API requests and server responses.

## 🛠️ Technical Implementation

- **Clean Architecture:** Clear separation of concerns between Routes, Controllers, and Services.
- **Type Safety & ORM:** Leveraging Prisma Client for secure and efficient database queries.
- **Modularity:** Reusable React components and isolated frontend logic.

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/tasks` | Retrieves all registered tasks. |
| `POST` | `/tasks` | Creates a new task. |
| `PUT` | `/tasks/:id` | Updates an existing task's data. |
| `DELETE` | `/tasks/:id` | Removes a task from the database. |

## ⚙️ Installation & Setup

### **Prerequisites**
* Node.js (v18+)
* PostgreSQL instance running.

### **1. Clone the repository**
```bash
git clone [https://github.com/juninhosol/TaskManagerAPI.git](https://github.com/juninhosol/TaskManagerAPI.git)
```
### **2. Backend Configuration**
```bash
cd backend
npm install
```

#### **Create a .env file in the backend root folder and add your connection string:**
```bash
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/taskmanager"
```

#### Run migrations and start the server:
```bash
npx prisma migrate dev
npm run dev
```

### **3. Frontend Configuration**
```bash
cd ../frontend
npm install
npm run dev
```

## 📈 Roadmap
* **JWT Authentication & Authorization.**

* **Task Priority levels and Due Dates.**

* **Advanced Filters and Pagination.**

* **Docker containerization.**
## Developed by Eduardo Junior
