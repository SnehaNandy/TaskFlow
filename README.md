# TaskFlow – MERN Stack Task Management Application

A full-stack task management application built using the MERN stack. TaskFlow helps users organize tasks, track their progress, manage priorities, and monitor daily productivity through a clean dashboard.

## Live Demo and Repository

- **GitHub Repository:** https://github.com/SnehaNandy/TaskFlow
- **Local Frontend:** http://localhost:5173
- **Local Backend:** http://localhost:5000

## Features

- **Dashboard:** Overview of task statistics and productivity.
- **My Tasks:** Create, view, edit, and delete tasks.
- **Task Priorities:** Organize tasks by High, Medium, and Low priority.
- **Task Status:** Track tasks as Pending, In Progress, or Completed.
- **Search and Filtering:** Find tasks and filter them based on their properties.
- **Calendar:** View tasks according to their due dates.
- **Daily Focus:** View today's tasks, overdue tasks, completed tasks, and daily progress.
- **MongoDB Integration:** Store and retrieve task data using MongoDB.

## Technology Stack

Frontend  -->  React.js, Vite, JavaScript 
Styling  -->  CSS3 
Backend  -->  Node.js, Express.js 
Database  -->  MongoDB |
ODM  -->  Mongoose 
API Requests  -->  Axios 
Development Tools  -->  Git, GitHub, VS Code, Postman 

## Project Architecture

TaskFlow follows a client-server architecture.


                 USER
                   |
                   v
          React Frontend (Vite)
                   |
             Axios Requests
                   |
                   v
          Express.js Backend
                   |
              API Routes
                   |
                   v
             Task Model
              (Mongoose)
                   |
                   v
               MongoDB


### Frontend

The React application provides the user interface and manages application state. It is organized into reusable components, pages, and an API service layer.

### Backend

The Express.js server handles HTTP requests, processes task operations, and communicates with MongoDB through Mongoose.

### Database

MongoDB stores task information, including task titles, priorities, statuses, and due dates.

## Project Structure

```text
TaskFlow/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Sidebar.jsx
│       │   ├── StatCard.jsx
│       │   └── TaskList.jsx
│       │
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── MyTasks.jsx
│       │   ├── Calendar.jsx
│       │   └── DailyFocus.jsx
│       │
│       ├── services/
│       │   └── taskService.js
│       │
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoutes.js
│   │
│   └── server.js
│
├── CodeZero-Evidence/
│   ├── CODEZERO-DOCUMENTATION.md
│   └── screenshot-1.png ... screenshot-7.png
│
├── screenshots/
│   ├── Dashboard.png
│   ├── MyTasks.png
│   ├── Calendar.png
│   └── DailyFocus.png
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```powershell
git clone https://github.com/SnehaNandy/TaskFlow.git
cd TaskFlow
```

### 2. Install dependencies

Install root dependencies:

```powershell
npm install
```

Install frontend dependencies:

```powershell
cd client
npm install
cd ..
```

Install backend dependencies:

```powershell
cd server
npm install
cd ..
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the database connection value with your own MongoDB connection string. Do not commit your `.env` file to GitHub.

### 4. Run the application

From the root TaskFlow directory:

```powershell
npm run dev
```

The root development script starts both the frontend and backend.

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Application Screenshots

Add screenshots of the working application in the following locations:

|     Page    |           Screenshot           |
|-------------|--------------------------------|
|   Dashboard | `screenshots/Dashboard.png`    |
|   My Tasks  | `screenshots/MyTasks.png`    |
|   Calendar  | `screenshots/Calendar.png`    |
| Daily Focus | `screenshots/DailyFocus.png` |

## AI-Assisted Development Experience

### AI Tool Used

CodeZero – AI coding assistant (OpenRouter).

CodeZero was used as an assistance tool during selected stages of TaskFlow development.

### Specific Tasks Assisted by CodeZero

1. **Project Architecture Planning:** Discussed the MERN stack architecture and the separation of frontend, backend, and database responsibilities.
2. **Repository Inspection:** Reviewed the existing TaskFlow repository and considered its existing files before initialization.
3. **Project Initialization Planning:** Prepared PowerShell commands and setup instructions for the Vite React frontend, Express backend, dependencies, and root-level development scripts.
4. **Folder Structure Planning:** Proposed an organized frontend and backend directory structure, including components, pages, models, routes, and configuration folders.
5. **Initial React Code Assistance:** Assisted with the initial `App.jsx` structure, component imports, React state setup, and sample task data.

### Independent Development and Verification

The application was further developed through coding, frontend-backend integration, styling, debugging, and testing.

The following functionality was independently checked during development:

- Creating, viewing, editing, and deleting tasks.
- Task status and priority handling.
- Dashboard statistics.
- Calendar task display.
- Daily Focus calculations, including completed and overdue tasks.
- MongoDB connection and frontend-backend communication.

Seven available screenshots documenting CodeZero interactions are included in the `CodeZero-Evidence/` folder.

The complete application was not generated entirely by AI. CodeZero assisted with selected development activities, while the remaining implementation, integration, debugging, and verification were carried out during project development.

## Future Improvements

- User authentication and authorization.
- Improved task reminders and notifications.
- Advanced productivity analytics.
- Responsive improvements for mobile devices.

## Author

**Sneha Nandy**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/SnehaNandy