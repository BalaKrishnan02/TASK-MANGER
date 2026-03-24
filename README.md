# TaskMaster - Premium MERN Task Manager

TaskMaster is a high-performance, visually stunning task management application built using the MERN (MongoDB, Express, React, Node.js) stack. It features a modern glassmorphism design, secure user authentication, and full CRUD capabilities.

## ✨ Features

- **Premium UI/UX**: Modern glassmorphism interface with neon accents and fluid animations.
- **Secure Authentication**: User registration and login with JWT-based sessions and bcrypt password encryption.
- **Task Management**: Full CRUD operations (Create, Read, Update, Delete) for tasks.
- **Priority & Status**: Organize tasks with priority levels (Low, Medium, High) and status tracking.
- **Responsive Design**: Fully functional on desktop and mobile devices.
- **Real-time Updates**: Immediate feedback on task operations.

## 🛠️ Technology Stack

- **Frontend**: React.js (Functional Components, Hooks), Vite, Axios, Lucide Icons, Vanilla CSS (Glassmorphism).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Atlas or Local).
- **Security**: JWT (JSON Web Tokens), Bcrypt.js.

## 🚀 Getting Started

### Prerequisites

- Node.js installed on your system.
- MongoDB server running locally or a MongoDB Atlas connection string.

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd task-manager
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` directory with:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/task-website
   JWT_SECRET=your_jwt_secret_key
   ```

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start Full Stack App (Recommended)**:
   From the root directory:
   ```bash
   npm start
   ```

2. **Access the application**:
   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Access the application**:
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

- `backend/`: Node.js/Express server, models, routes, and middleware.
- `frontend/`: React application, components, pages, and assets.
- `README.md`: Project documentation.

## 👤 Author

- Developed for Student Task Management Project.
