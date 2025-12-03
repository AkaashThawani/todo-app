# Todo App Architecture

## Overview
A full-stack todo application built with modern TypeScript technologies, featuring a RESTful API backend and a responsive React frontend with Redux Toolkit state management. Includes advanced features like timestamp tracking, visual overdue indicators, and timezone-aware date handling.

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Validation**: Zod (schema validation and type inference)
- **Database**: LowDB (JSON file-based in-memory storage)
- **Middleware**: CORS for cross-origin requests

### Frontend
- **Build Tool**: Vite
- **Framework**: React 18
- **Language**: TypeScript
- **State Management**: Redux Toolkit + RTK Query
- **Forms**: React Hook Form + Zod Resolver
- **Styling**: Tailwind CSS + Material-UI
- **UI Components**: Material-UI (MUI)
- **Date Handling**: Custom utilities (no external dependencies)

## Project Structure

```
todo-app/
├── backend/
│   ├── src/
│   │   ├── schemas/          # Zod validation schemas
│   │   │   ├── todo.ts
│   │   │   └── category.ts
│   │   ├── db/               # LowDB setup and CRUD operations
│   │   │   └── index.ts
│   │   ├── routes/           # Express route handlers
│   │   │   ├── todos.ts
│   │   │   └── categories.ts
│   │   ├── middleware/       # Custom middleware
│   │   │   └── validation.ts
│   │   └── app.ts            # Express app configuration
│   ├── package.json
│   ├── tsconfig.json
│   ├── server.ts             # Server entry point
│   └── db.json               # LowDB data file (auto-generated)
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── TodoItem.tsx
│   │   │   ├── TodoList.tsx
│   │   │   ├── TodoForm.tsx
│   │   │   └── CategoryForm.tsx
│   │   ├── pages/            # Page components
│   │   │   └── Dashboard.tsx
│   │   ├── store/            # Redux store configuration
│   │   │   ├── index.ts
│   │   │   └── apis/         # RTK Query API slices
│   │   │       ├── todosApi.ts
│   │   │       └── categoriesApi.ts
│   │   ├── schemas/          # Zod schemas for frontend
│   │   │   ├── todo.ts
│   │   │   └── category.ts
│   │   ├── utils/            # Utility functions
│   │   │   └── dateUtils.ts  # Date formatting & calculations
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── package.json
├── .gitignore
├── tasklist.md               # Development task tracking
├── assesment.txt             # Original assessment requirements
├── architecture.md           # This file
└── README.md                 # Setup and usage documentation
```

## Data Models

### Todo
```typescript
{
  id: string;                      // Unique identifier
  title: string;                   // 1-100 characters, required
  description?: string;            // Optional, max 500 characters
  completed: boolean;              // Completion status
  completedAt?: string;            // ISO timestamp when marked complete
  dueDate: string;                 // Required, date string (YYYY-MM-DD)
  categoryId?: string;             // Optional category reference
  createdAt: string;               // ISO timestamp
  updatedAt: string;               // ISO timestamp
}
```

### Category
```typescript
{
  id: string;                      // Unique identifier
  name: string;                    // Category name, required
  createdAt: string;               // ISO timestamp
}
```

## API Specification

### Base URL
- Development: `http://localhost:3001/api`

### Todos Endpoints

#### GET /api/todos
Get all todos with optional filtering and sorting.

**Query Parameters:**
- `status` (optional): `active` | `completed` - Filter by completion status
- `sort` (optional): `created` | `due` - Sort order
- `category` (optional): Category ID - Filter by category

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1733191234567",
      "title": "Complete project",
      "description": "Finish the todo app",
      "completed": false,
      "completedAt": null,
      "dueDate": "2025-12-10",
      "categoryId": "1733191234568",
      "createdAt": "2025-12-02T12:00:00Z",
      "updatedAt": "2025-12-02T12:00:00Z"
    }
  ]
}
```

#### POST /api/todos
Create a new todo.

**Request Body:**
```json
{
  "title": "New task",
  "description": "Task description",
  "dueDate": "2025-12-10",
  "categoryId": "1733191234568",
  "completed": false
}
```

**Response:**
```json
{
  "success": true,
  "data": { /* created todo */ },
  "message": "Todo created successfully"
}
```

#### PUT /api/todos/:id
Update an existing todo.

**Request Body:** Partial todo object

**Response:**
```json
{
  "success": true,
  "data": { /* updated todo */ },
  "message": "Todo updated successfully"
}
```

#### DELETE /api/todos/:id
Delete a todo.

**Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

### Categories Endpoints

#### GET /api/categories
Get all categories.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1733191234568",
      "name": "Work",
      "createdAt": "2025-12-02T12:00:00Z"
    }
  ]
}
```

#### POST /api/categories
Create a new category.

**Request Body:**
```json
{
  "name": "Personal"
}
```

#### DELETE /api/categories/:id
Delete a category (only if no todos are assigned to it).

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "details": [ /* Zod validation errors if applicable */ ]
}
```

## State Management Architecture

### Redux Store Structure
The application uses Redux Toolkit with RTK Query for API state management.

```typescript
// Store configuration (frontend/src/store/index.ts)
{
  // API slices (automatically managed by RTK Query)
  todosApi: {
    queries: { /* cached query results */ },
    mutations: { /* mutation state */ }
  },
  categoriesApi: {
    queries: { /* cached query results */ },
    mutations: { /* mutation state */ }
  }
}
```

### RTK Query API Slices

**Todos API Slice** (`frontend/src/store/apis/todosApi.ts`)
- `useGetTodosQuery({ status, sort, category })` - Fetch and cache todos
- `useCreateTodoMutation()` - Create new todo
- `useUpdateTodoMutation()` - Update existing todo
- `useDeleteTodoMutation()` - Delete todo

**Categories API Slice** (`frontend/src/store/apis/categoriesApi.ts`)
- `useGetCategoriesQuery()` - Fetch and cache categories
- `useCreateCategoryMutation()` - Create new category
- `useDeleteCategoryMutation()` - Delete category

### Cache Invalidation Strategy
RTK Query uses tags for automatic cache invalidation:
- `['Todos']` tag - Invalidated on create/update/delete operations
- `['Categories']` tag - Invalidated on create/delete operations

## Component Architecture

### Page Components

**Dashboard** (`frontend/src/pages/Dashboard.tsx`)
- Main application page
- Manages filter state (status, sort, category)
- Controls modal visibility for forms
- Coordinates between TodoList, TodoForm, and CategoryForm

### Feature Components

**TodoList** (`frontend/src/components/TodoList.tsx`)
- Fetches and displays filtered/sorted todos
- Handles loading and error states
- Manages todo toggle, edit, and delete actions
- Renders empty state when no todos exist

**TodoItem** (`frontend/src/components/TodoItem.tsx`)
- Displays individual todo with all details
- Visual indicators for completion status and overdue tasks
- Color-coded due dates based on urgency
- Shows all timestamps (created, updated, completed, due)
- Edit and delete action buttons

**TodoForm** (`frontend/src/components/TodoForm.tsx`)
- Create or edit todo modal dialog
- Form validation with React Hook Form + Zod
- Pre-fills form data when editing
- Field order: Title → Category → Description → Due Date

**CategoryForm** (`frontend/src/components/CategoryForm.tsx`)
- Create new category modal dialog
- Simple form with validation

## Data Flow

### Read Flow (Query)
1. Component mounts → Calls `useGetTodosQuery()` hook
2. RTK Query checks cache → Returns cached data if available
3. If not cached or stale → Makes API request to backend
4. Backend validates request → Queries LowDB → Returns data
5. RTK Query updates cache → Component re-renders with data

### Write Flow (Mutation)
1. User triggers action (create/update/delete)
2. Component calls mutation hook (e.g., `useCreateTodoMutation()`)
3. RTK Query sends request to backend
4. Backend validates with Zod → Performs database operation
5. Backend returns success/error response
6. RTK Query invalidates relevant cache tags
7. Affected queries automatically refetch
8. UI updates with fresh data

### Completion Toggle Flow
1. User clicks checkbox on TodoItem
2. TodoList calls `handleToggle(id)`
3. Mutation sent to `PUT /api/todos/:id` with `{ completed: !currentStatus }`
4. Backend updates todo and sets/clears `completedAt` timestamp
5. Response cached and UI updates immediately

## Date and Time Handling

### Timezone-Aware Date Utilities
All date operations use custom utilities (`frontend/src/utils/dateUtils.ts`) that handle timezone conversions properly.

**Key Functions:**
- `parseLocalDate(dateString)` - Parse date in local timezone
- `getTodayLocal()` - Get today's date without timezone issues
- `isOverdue(dueDate, completed)` - Check if task is overdue
- `getDaysOverdue(dueDate)` - Calculate days overdue
- `getDueDateStatus(dueDate, completed)` - Get urgency level
- `formatDueDate(dueDate, completed)` - Format with context
- `formatRelativeTime(dateString)` - "2 hours ago", "yesterday"
- `formatDateTime(dateString)` - "Dec 2, 2025 at 3:00 PM"

### Visual Date Indicators
- **Green** (safe): 3+ days until due
- **Yellow** (warning): 1-2 days until due
- **Orange** (urgent): Due today
- **Red** (overdue): Past due date

## Validation Strategy

### Backend Validation (Zod)
All API requests are validated using Zod schemas before processing.

**Validation Middleware** (`backend/src/middleware/validation.ts`)
- Intercepts requests
- Validates request body against schema
- Returns 400 error with details if validation fails

**Todo Validation Rules:**
- `title`: Required, 1-100 characters
- `description`: Optional, max 500 characters
- `dueDate`: Required, non-empty string
- `categoryId`: Optional string
- `completed`: Boolean

**Category Validation Rules:**
- `name`: Required, non-empty string

### Frontend Validation (React Hook Form + Zod)
Forms use the same Zod schemas for client-side validation.

**Benefits:**
- Real-time validation feedback
- Type-safe form data
- Consistent validation rules with backend
- Clear error messages

## Visual Design System

### Color Scheme
- **Primary**: Material-UI default blue
- **Success/Completed**: Green (#10b981)
- **Warning**: Yellow/Orange
- **Danger/Overdue**: Red (#dc2626)
- **Neutral**: Gray scale

### Component States
- **Active Todo**: White background, gray border
- **Completed Todo**: Green tint background, green border
- **Overdue Todo**: Red tint background, red border with warning badge

### Typography
- **Title**: text-lg font-semibold
- **Description**: text-sm text-gray-600
- **Timestamps**: text-xs text-gray-500
- **Badges**: text-xs font-medium

### Spacing
- Card padding: p-4
- Element gaps: gap-2, gap-3
- Section spacing: space-y-2, space-y-4

## Performance Optimizations

### RTK Query Features
- **Automatic Caching**: Reduces unnecessary API calls
- **Background Refetching**: Keeps data fresh
- **Deduplication**: Multiple components can use same query
- **Optimistic Updates**: Immediate UI feedback
- **Polling**: Optional periodic refetching

### React Optimizations
- Component memoization where beneficial
- Efficient re-render patterns
- Lazy loading of heavy components

## Error Handling

### Backend Error Handling
- Try-catch blocks in all route handlers
- Zod validation errors with detailed messages
- 404 errors for non-existent resources
- 500 errors for server issues

### Frontend Error Handling
- RTK Query provides error states automatically
- Components display error messages to users
- Toast notifications for mutation results
- Graceful degradation for missing data

## Security Considerations

### Backend Security
- CORS configured for frontend origin only
- Input validation prevents malicious data
- TypeScript type safety throughout

### Frontend Security
- XSS prevention through React's default escaping
- Validation before submission
- No sensitive data in localStorage/sessionStorage

## Development Workflow

1. **Backend Development**
   - Define Zod schemas
   - Create database operations
   - Implement API routes
   - Test with REST client

2. **Frontend Development**
   - Create corresponding Zod schemas
   - Set up RTK Query API slices
   - Build UI components
   - Connect to backend

3. **Testing**
   - Manual testing of all user stories
   - Validation testing
   - Error handling verification
   - Cross-browser testing

4. **Documentation**
   - Code comments
   - README updates
   - Architecture documentation

