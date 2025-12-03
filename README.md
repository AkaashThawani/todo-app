# Todo App - Full-Stack Assessment

A modern, full-stack todo application built with React, Redux Toolkit, Node.js, Express, and TypeScript. Features comprehensive timestamp tracking, visual overdue indicators, category management, filtering, sorting, and a professional Tailwind CSS interface.

## 🚀 Features

### Core Functionality
- ✅ **Create, Read, Update, Delete** todos
- ✅ **Mandatory Due Dates** - All todos require a due date
- ✅ **Category Management** - Create and assign categories to todos
- ✅ **Status Filtering** - Filter by All, Active, or Completed
- ✅ **Sorting** - Sort by creation date or due date
- ✅ **Category Filtering** - Filter todos by specific category
- ✅ **Responsive Design** - Works seamlessly on all devices

### Advanced Features
- ✅ **Completion Timestamp Tracking** - Track when tasks are completed
- ✅ **Visual Overdue Indicators** - Red borders and warning badges for overdue tasks
- ✅ **Color-Coded Due Dates** - Urgency-based color coding (green/yellow/orange/red)
- ✅ **Relative Time Display** - "2 hours ago", "Due tomorrow", etc.
- ✅ **Updated Timestamp** - Track last modification time
- ✅ **Smart Date Handling** - Timezone-aware date comparisons
- ✅ **Professional UI** - Tailwind CSS styling with Material-UI components

### Technical Features
- ✅ **TypeScript** - Full type safety across frontend and backend
- ✅ **Zod Validation** - Schema validation for data integrity
- ✅ **Redux Toolkit + RTK Query** - Modern state management
- ✅ **Material-UI + Tailwind CSS** - Professional, consistent styling
- ✅ **RESTful API** - Clean API design with proper error handling
- ✅ **In-memory Database** - LowDB for data persistence
- ✅ **React Hook Form** - Efficient form handling with validation

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Redux Toolkit** with RTK Query for state management
- **Tailwind CSS** for utility-first styling
- **Material-UI** for UI components
- **React Hook Form** + Zod for form validation
- **Vite** for lightning-fast build tooling

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **Zod** for API request validation
- **LowDB** for in-memory data persistence
- **CORS** for cross-origin requests

## 📋 Prerequisites

- **Node.js** 18+ and npm
- **Git** for cloning the repository

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/AkaashThawani/todo-app
cd todo-app
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Start the Backend Server
```bash
cd backend
npm run dev
```
The backend will start on `http://localhost:3001`

### 5. Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will start on `http://localhost:5173`

### 6. Open Your Browser
Navigate to `http://localhost:5173` to use the application.

## 📁 Project Structure

```
todo-app/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── app.ts          # Express app setup
│   │   ├── db/             # LowDB database setup
│   │   │   └── index.ts    # Database CRUD operations
│   │   ├── middleware/     # Validation middleware
│   │   ├── routes/         # API route handlers
│   │   │   ├── todos.ts    # Todo endpoints
│   │   │   └── categories.ts # Category endpoints
│   │   └── schemas/        # Zod validation schemas
│   │       ├── todo.ts
│   │       └── category.ts
│   ├── package.json
│   └── server.ts           # Server entry point
├── frontend/                # React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── TodoItem.tsx
│   │   │   ├── TodoList.tsx
│   │   │   ├── TodoForm.tsx
│   │   │   └── CategoryForm.tsx
│   │   ├── pages/          # Page components
│   │   │   └── Dashboard.tsx
│   │   ├── schemas/        # Zod validation schemas
│   │   ├── store/          # Redux store and APIs
│   │   │   ├── index.ts    # Store configuration
│   │   │   └── apis/       # RTK Query API slices
│   │   ├── utils/          # Utility functions
│   │   │   └── dateUtils.ts # Date formatting & calculations
│   │   └── main.tsx        # App entry point
│   ├── package.json
│   └── vite.config.ts      # Vite configuration
└── README.md
```

## 🔧 Available Scripts

### Backend
- `npm run dev` - Start development server with hot reload (ts-node)
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start development server with HMR
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally

## 🎯 API Endpoints

### Todos
- `GET /api/todos` - Get all todos (supports query params for filtering/sorting)
  - Query params: `?status=active|completed&sort=created|due&category={categoryId}`
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo (including completion status)
- `DELETE /api/todos/:id` - Delete todo

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category
- `DELETE /api/categories/:id` - Delete category (only if no todos assigned)

## 📝 Usage Guide

### Creating Todos
1. Click "Add Todo" button
2. Fill in:
   - **Title** (required)
   - **Category** (optional)
   - **Description** (optional)
   - **Due Date** (required - mandatory field)
3. Click "Add Todo"

### Managing Categories
1. Click "Add Category" button
2. Enter category name
3. Click "Create Category"

### Filtering and Sorting
- **Status Filter**: Click All, Active, or Completed buttons
- **Category Filter**: Use dropdown to filter by specific category
- **Sort**: Toggle between "Created" and "Due Date" sorting

### Editing Todos
1. Click the edit icon (✏️) on any todo
2. Modify any fields (category will be pre-filled)
3. Click "Update Todo"

### Deleting Todos
1. Click the delete icon (🗑️) on any todo
2. Confirm deletion in the prompt

## 🎨 Visual Features

### Overdue Task Indicators
- **Red Border & Background**: Tasks past their due date
- **Warning Badge**: "⚠️ OVERDUE by X days" display
- **Color-Coded Due Dates**:
  - 🟢 **Green**: 3+ days away (safe)
  - 🟡 **Yellow**: 1-2 days away (warning)
  - 🟠 **Orange**: Due today (urgent)
  - 🔴 **Red**: Overdue

### Timestamp Display
- **Due Date**: Contextual display ("Due tomorrow", "Due in 3 days")
- **Completed**: Shows when task was marked complete
- **Created**: Shows when task was created (relative time)
- **Updated**: Shows last modification time (if different from creation)

## 🧪 Development Notes

### Data Persistence
- Uses **LowDB** for in-memory JSON database
- Data persists between server restarts
- Database file: `backend/db.json`
- Automatically creates file on first run

### Validation
- **Frontend**: Zod schemas with React Hook Form
  - Real-time validation
  - Clear error messages
- **Backend**: Zod schemas with custom middleware
  - Request validation
  - Detailed error responses

### State Management
- **Redux Toolkit** for global state configuration
- **RTK Query** for API state management
  - Automatic caching
  - Cache invalidation with tags
  - Optimistic updates
  - Loading/error state handling

### Date Handling
- **Timezone-Aware**: All date comparisons use local timezone
- **Custom Utilities**: Built-in date formatting functions
- **No External Dependencies**: Uses native JavaScript Date API

### Styling
- **Tailwind CSS**: Utility-first styling throughout
- **Material-UI**: Professional components (buttons, dialogs, inputs)
- **Consistent Theme**: Color-coded states and urgency levels
- **Responsive**: Mobile-first design approach

## 🎯 Assessment Requirements Coverage

### ✅ All User Stories Implemented
1. ✅ Create todo with title, description, and due date
2. ✅ Assign category to each todo
3. ✅ View todos grouped by categories (filter by category)
4. ✅ Mark todo as complete or incomplete
5. ✅ Edit existing todo details
6. ✅ Delete todo
7. ✅ Create new categories
8. ✅ Filter by completion status (all, active, completed)
9. ✅ Sort by due date or creation date

### ✅ All Technical Requirements Met
**Backend:**
- ✅ Node.js + Express.js + TypeScript setup
- ✅ RESTful API with CRUD operations
- ✅ In-memory database (LowDB)
- ✅ Error handling and input validation (Zod)

**Frontend:**
- ✅ React + TypeScript with Vite
- ✅ Components for todos, categories, and forms
- ✅ Redux Toolkit store with RTK Query API slices

**Bonus Features:**
- ✅ Advanced timestamp tracking
- ✅ Visual overdue indicators
- ✅ Color-coded urgency system
- ✅ Professional Tailwind CSS styling
- ✅ Comprehensive date utilities
- ✅ Enhanced user experience

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is part of a technical assessment and is not licensed for external use.

---

**Built with ❤️ using modern web technologies**
