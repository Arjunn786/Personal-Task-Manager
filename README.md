# Personal Task Manager

A full-featured React application for managing personal tasks with authentication, state management, and a modern UI.

## Features

### 🔐 Authentication & Routing
- **Login Page** (`/login`) - Simple authentication form
- **Protected Dashboard** (`/dashboard`) - Accessible only after login
- **Automatic Redirects** - Redirects to login if accessing dashboard without authentication
- **React Router** integration for seamless navigation

### 🏪 State Management
- **Redux Toolkit** for predictable state management
- **Authentication State** - User login status and info
- **Tasks State** - Complete CRUD operations for tasks
- **Typed Redux Hooks** for better TypeScript integration

### ✅ Task Management
- **Add Tasks** - Create tasks with title, description, and priority
- **Mark Complete/Incomplete** - Toggle task completion status
- **Edit Tasks** - Update existing task details
- **Delete Tasks** - Remove tasks from the list
- **Filter Tasks** - View All, Completed, or Pending tasks only
- **Priority Levels** - Low, Medium, High priority with color coding

### 🎨 Modern UI & Styling
- **Tailwind CSS** for responsive, utility-first styling
- **ShadCN UI Components** for professional look and feel
- **Toast Notifications** for user feedback
- **Responsive Design** that works on all devices
- **Interactive Cards** with hover effects and status indicators

### 💾 Data Persistence
- **localStorage Integration** - Tasks persist after page reload
- **Initial Data Loading** - Fetches sample tasks from JSONPlaceholder API
- **Automatic Saving** - Tasks are saved to localStorage on every change

### 🎯 Bonus Features
- **Toast Notifications** for all user actions (add, update, delete, complete)
- **Task Statistics** - Dashboard showing total, completed, and pending tasks
- **Visual Priority Indicators** - Color-coded task cards based on priority
- **Date Tracking** - Shows when each task was created
- **Loading States** and error handling

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Redux Toolkit** for state management
- **React Router DOM** for routing
- **Tailwind CSS** for styling
- **ShadCN UI** for components
- **Lucide React** for icons

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

### Usage

1. **Login:** Use any email and password to log in (demo authentication)
2. **Dashboard:** View your task statistics and manage tasks
3. **Add Tasks:** Click "Add Task" to create new tasks
4. **Manage Tasks:** Use the icons to edit, complete, or delete tasks
5. **Filter:** Use the filter buttons to view specific task types

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # ShadCN UI components
│   ├── TaskCard.tsx     # Individual task display
│   ├── TaskDialog.tsx   # Add/Edit task modal
│   └── ProtectedRoute.tsx # Authentication guard
├── pages/               # Application pages
│   ├── LoginPage.tsx    # Authentication page
│   └── DashboardPage.tsx # Main task management page
├── store/               # Redux store configuration
│   ├── authSlice.ts     # Authentication state
│   ├── tasksSlice.ts    # Tasks state and actions
│   ├── store.ts         # Store configuration
│   └── hooks.ts         # Typed Redux hooks
├── lib/                 # Utility functions
│   └── utils.ts         # Class name utilities
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Key Features Implementation

### Authentication Flow
- Redux manages login state
- Protected routes check authentication status
- Automatic redirects for unauthorized access

### Task Management
- Complete CRUD operations through Redux actions
- Real-time UI updates with optimistic rendering
- Persistent storage using localStorage

### User Experience
- Toast notifications for all actions
- Intuitive task filtering and sorting
- Responsive design for mobile and desktop
- Loading states and error handling

## Demo Credentials
Since this is a demo application, you can use any email and password combination to log in.

## Future Enhancements
- User registration and real authentication
- Task categories and tags
- Due dates and reminders
- Task sharing and collaboration
- Search functionality
- Dark mode support
- Drag and drop task reordering

---

Built with ❤️ using React, Redux Toolkit, and modern web technologies.