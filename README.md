# Smart Todo App

A full-stack **MERN Task Management Application** that helps users create, organize, and track their daily tasks efficiently. The application includes secure authentication, task management features, search and filtering, progress tracking, and personalized theme preferences.

Built with the **MongoDB, Express.js, React, and Node.js (MERN) stack** with a focus on clean architecture, reusable components, and a modern user experience.

---

## Features

### Authentication & User Management

- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Forgot password and reset password functionality
- Protected routes for authenticated users
- User profile management
- Persistent login state using localStorage

### Task Management

- Create new tasks
- Update existing tasks
- Delete tasks
- View all personal tasks
- Task status management:
  - Todo
  - In Progress
  - Completed

- Task priority levels:
  - Low
  - Medium
  - High

- Add due dates to tasks
- View recently added tasks

### Dashboard

- Task statistics overview:
  - Total tasks
  - Completed tasks
  - Pending tasks

- Task completion progress bar
- Recently created tasks preview

### Search & Filtering

- Search tasks by title and description
- Filter tasks by status:
  - All
  - Todo
  - In Progress
  - Completed

### Theme Support

- Light and dark mode
- User theme preference stored in database
- Theme persistence across sessions

### User Interface

- Responsive dashboard layout
- Sidebar navigation
- Mobile-friendly navbar
- Reusable UI components
- Toast notifications
- Form validation
- Clean modern design using Tailwind CSS

---

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Context API
- React Hot Toast
- Lucide React Icons
- Day.js

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- dotenv
- CORS

---

## Project Structure

```
smart-todo-app/

│
├── backend/
│
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── server.js
│   └── .env
│
│
└── frontend/

    ├── src/
    │
    ├── axios/
    │
    ├── components/
    │   ├── layout/
    │   ├── tasks/
    │   └── ui/
    │
    ├── context/
    │
    ├── hooks/
    │
    ├── layouts/
    │
    ├── pages/
    │
    ├── routes/
    │
    ├── utils/
    │
    ├── App.jsx
    └── main.jsx
```

---

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-username/smart-todo-app.git

cd smart-todo-app
```

---

### Backend Setup

Navigate to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string

PORT=3000

JWT_SECRET=your_secret_key
```

Start backend server:

Development mode:

```bash
npm run dev
```

or:

```bash
node server.js
```

Backend will run on:

```
http://localhost:3000
```

---

### Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## API Endpoints

### Authentication Routes

| Method | Endpoint                          | Description          |
| ------ | --------------------------------- | -------------------- |
| POST   | `/api/auth/register`              | Register user        |
| POST   | `/api/auth/login`                 | Login user           |
| POST   | `/api/auth/forgot-password`       | Generate reset token |
| POST   | `/api/auth/reset-password/:token` | Reset password       |

---

### Task Routes

Authentication required.

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| POST   | `/api/tasks`     | Create task     |
| GET    | `/api/tasks`     | Get all tasks   |
| GET    | `/api/tasks/:id` | Get single task |
| PATCH  | `/api/tasks/:id` | Update task     |
| DELETE | `/api/tasks/:id` | Delete task     |

---

### User Routes

| Method | Endpoint           | Description             |
| ------ | ------------------ | ----------------------- |
| PATCH  | `/api/users/theme` | Update theme preference |

---

## Authentication Flow

1. User registers an account.
2. Password is hashed before storing in MongoDB.
3. User logs in and receives a JWT token.
4. Token is stored locally on the client.
5. Axios automatically attaches the token to protected requests.
6. Backend middleware verifies the token before allowing access.

---

## Application Architecture

The project follows a clean separation of responsibilities:

### Backend

- Models handle database schemas.
- Controllers contain business logic.
- Routes define API endpoints.
- Middleware handles authentication.

### Frontend

- Components handle reusable UI.
- Context API manages global state.
- Hooks provide reusable logic.
- Pages represent application views.
- Services handle API communication.

---

## Future Improvements

Possible improvements:

- Add task drag-and-drop functionality
- Add task categories/tags
- Add email delivery for password reset
- Add user avatar uploads
- Add pagination for large task lists
- Add task notifications and reminders
- Deploy frontend and backend
- Add automated testing

---

## Author

Developed by **Mursal Ugas Ali**

 Full Stack Developer

 LinkedIn: [Mursal Ugas Ali](https://www.linkedin.com/in/mursal-ugas-remote)

---
