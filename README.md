# MERN Stack To-Do List Application

A full-stack, scalable To-Do List management system built with modern MERN architecture. It features user authentication, a context-driven React framework, RESTful API pagination, sorting and filtering capabilities, and a dynamic premium design using Glassmorphism and complete Dark Mode support.

## Features
- **User Authentication:** Secure JWT-based registration and login system.
- **Task Management:** Create, Read, Update, and Delete tasks easily.
- **Advanced Dashboard:** Filter tasks by status, paginate large lists, and sort by date.
- **Responsive UI:** Custom Vanilla CSS featuring smooth micro-animations and adaptive layouts.
- **Dark Mode:** System-integrated dark theme toggler via React Context.

## Tech Stack
- **Database:** MongoDB
- **Backend:** Node.js, Express.js, JSON Web Tokens (JWT), bcrypt.js
- **Frontend:** React (Vite), React Router DOM, Context API, Lucide React

## Local Installation

1. Clone this repository.
2. Install dependencies for the backend and frontend:
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```
3. Set your environment variables in `backend/.env` (e.g. `MONGO_URI`, `JWT_SECRET`).
4. Start the backend: `node server.js` from the `backend/` folder.
5. Start the frontend: `npm run dev` from the `frontend/` folder.
