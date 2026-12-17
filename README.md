# TaskFlow – MERN Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It helps users organize their tasks, monitor progress, manage deadlines, and stay productive through a simple dashboard.

## Features

- **Dashboard:** Overview of tasks and task statistics.
- **My Tasks:** Create, view, edit, delete, search, and filter tasks.
- **Calendar:** View scheduled tasks by date with monthly navigation.
- **Daily Focus:** Track today's tasks, overdue tasks, completed tasks, and daily progress.
- **Task Priorities:** Organize tasks according to priority.
- **Task Status:** Manage tasks using Pending, In Progress, and Completed statuses.
- **Database Integration:** Store and retrieve tasks using MongoDB.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
TaskFlow/
├── client/          # React frontend
├── server/          # Express backend
├── package.json     # Root scripts and dependencies
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Install root dependencies

```bash
npm install
```

### 3. Install frontend dependencies

```bash
cd client
npm install
cd ..
```

### 4. Install backend dependencies

```bash
cd server
npm install
cd ..
```

### 5. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own credentials.

### 6. Start the application

From the root directory, run:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## Database

TaskFlow uses MongoDB to store task information. Mongoose is used for database operations and communication with the backend.

## AI-Assisted Development

CodeZero was used during selected stages of project planning, architecture design, and initialization. The development process also involved independent implementation, debugging, testing, and verification.

## Future Improvements

- User authentication and authorization
- Task reminders and notifications
- Improved analytics and productivity reports
- Additional task organization features

## Author

Developed as part of a MERN Stack internship project.
