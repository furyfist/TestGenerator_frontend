# Quiz Management System - Frontend (React)

A complete React application providing the user interface for the NTA Quiz Management System. Built to communicate with a FastAPI backend.

## Overview

This application provides two distinct role-based experiences:

- **Admin/Teacher:** Create quizzes, add questions, assign to students, and view live results
- **Student:** View assigned quizzes, take tests, and receive instant scores

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Vite** | Build tool and development server |
| **React** | Core UI library |
| **React Router** | Page navigation and routing |
| **Axios** | HTTP communication with backend |
| **Context API** | Global state management (authentication) |

---

## Prerequisites

Before running this application, ensure you have:

1. **Node.js and npm** (v18 or higher)
2. **Backend Server** running at `http://localhost:8000`

---

## Installation & Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Run the Application

You need **two terminals** running simultaneously:

**Terminal 1 - Backend:**
```bash
cd ntaTest
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Project Structure

```
frontend/
├── public/                    # Static assets
└── src/
    ├── components/            # Reusable components
    │   ├── Layout.jsx
    │   └── ProtectedRoute.jsx
    │
    ├── contexts/              # Global state management
    │   └── AuthContext.jsx
    │
    ├── pages/                 # Page components
    │   ├── AdminDashboard.jsx
    │   ├── AdminQuizDetail.jsx
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── StudentDashboard.jsx
    │   └── QuizAttempt.jsx
    │
    ├── services/              # API communication
    │   └── apiService.js
    │
    ├── App.jsx                # Router setup
    ├── main.jsx               # App entry point
    └── index.css              # Global styles
```

---

## Key Architecture Components

### `apiService.js` - The API Brain

**Purpose:** Centralized API communication layer

**Key Features:**
- Uses Axios to create a single HTTP client
- Automatically attaches `access_token` from localStorage to all requests via interceptors
- Handles all backend communication

**Debug tip:** If API calls fail, check this file first for endpoint correctness

---

###  `AuthContext.jsx` - The App's Memory

**Purpose:** Global authentication state management

**Provides:**
- `user` - Current user object
- `token` - JWT access token
- `isLoading` - Loading state flag
- `isAuthenticated` - Boolean auth status
- `login()` - Login function
- `logout()` - Logout function

**Debug tip:** If the app "forgets" logged-in users or throws null reference errors, check if components are waiting for `isLoading` to be false before accessing `user`

---

###  `App.jsx` - The Traffic Cop

**Purpose:** Application routing configuration

**Route Categories:**
1. **Public:** `/login`, `/register`
2. **Admin Protected:** Wrapped in `<ProtectedRoute role="admin">`
3. **Student Protected:** Wrapped in `<ProtectedRoute role="student">`

---

###  `ProtectedRoute.jsx` - The Security Guard

**Purpose:** Route access control

**Logic:**
- Not authenticated → Redirect to `/login`
- Wrong role (e.g., student accessing admin route) → Redirect to correct dashboard
- Correct role → Render the requested component

---

## User Workflows

###  Authentication Flow (Public)

#### Login (`/login`)
1. User submits credentials
2. Calls `login()` from AuthContext
3. On success, redirects to role-appropriate dashboard

#### Register (`/register`)
1. User submits registration form
2. Calls register API
3. On success, automatically calls `login()` and redirects

---

###  Admin Workflow

#### Admin Dashboard (`/admin/dashboard`)
- View all quizzes
- Create new quiz form
- On quiz creation → Navigate to `/admin/quiz/:quizId`

#### Quiz Detail Page (`/admin/quiz/:quizId`)

**Features:**
- **Results Table:** Displays all assigned students and their scores
- **Assign Students:** Form to assign quiz to students by ID
- **Add Questions:** Form to create new questions for the quiz

**API Calls:**
- `GET /quizzes/:quizId/results` - Fetch results
- `POST /quizzes/:quizId/assign` - Assign to student
- `POST /quizzes/:quizId/questions` - Add question

---

###  Student Workflow

#### Student Dashboard (`/student/dashboard`)
- Displays "to-do list" of assigned quizzes
- Each quiz card links to `/attempt/:assignmentId`
- Shows completion status

**API Call:** `GET /quizzes/assigned/me`

#### Quiz Attempt Page (`/attempt/:assignmentId`)

**Flow:**
1. Fetch quiz questions (without answers)
2. User selects answers (stored in React state)
3. On submit, format answers and POST to backend
4. Display score in alert
5. Navigate back to dashboard

**API Calls:**
- `GET /quizzes/assigned/:assignmentId` - Fetch quiz
- `POST /quizzes/assigned/:assignmentId/submit` - Submit answers

---

## Troubleshooting

###  Blank White Page

**Cause:** Fatal JavaScript error crashed React

**Solution:**
1. Open Developer Console (F12)
2. Look for red error messages
3. Usually a `TypeError` like `Cannot read properties of null`
4. Ensure components check `isLoading` before accessing `user`

---

###  CORS Error

**Cause:** Backend blocking frontend requests

**Solution:**
1. Add your frontend URL to `origins` list in `app/main.py`
2. Restart backend server

Example:
```python
origins = [
    "http://localhost:5173",  # Add this
]
```

---

###  Login/Register Fails (400/401)

**Cause:** Backend rejecting request

**Solution:**
1. Check backend terminal for detailed error
2. Common errors:
   - `401`: Wrong username/password
   - `400`: Email already exists or invalid password

---

###  "Ghost" Login State

**Cause:** Invalid token stuck in localStorage

**Solution:**
1. Open Developer Console (F12)
2. Go to **Application** tab
3. Navigate to **Local Storage**
4. Delete the `token` entry
5. Refresh page

---

## API Endpoints Reference

### Authentication
- `POST /auth/register` - Create new account
- `POST /auth/login` - Login and receive token

### Admin Endpoints
- `POST /quizzes/` - Create quiz
- `GET /quizzes/:quizId/results` - Get quiz results
- `POST /quizzes/:quizId/assign` - Assign quiz to student
- `POST /quizzes/:quizId/questions` - Add question

### Student Endpoints
- `GET /quizzes/assigned/me` - Get assigned quizzes
- `GET /quizzes/assigned/:assignmentId` - Get quiz details
- `POST /quizzes/assigned/:assignmentId/submit` - Submit answers

---

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---
