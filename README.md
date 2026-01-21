# 📋 Insightt To-Do App - Full Stack Technical Test

A full-stack task management application built with **React**, **Express**, **TypeScript**, and **MongoDB**, implementing Auth0 authentication and following enterprise-level best practices.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.x
- **pnpm** >= 8.x (or npm/yarn)
- **MongoDB** (Cloud or Local)
- **Auth0 Account** (for authentication)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd my-todo-app

# Install dependencies
pnpm install

# Start both frontend and backend
pnpm dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:4000

---

## 📁 Project Structure

```
my-todo-app/
├── packages/
│   ├── client/          # React + Vite + TypeScript frontend
│   ├── server/          # Express + TypeScript backend
│   └── shared/          # Shared Zod schemas and types
├── pnpm-workspace.yaml  # Monorepo configuration
└── package.json         # Root scripts
```

---

## ⚙️ Configuration

### Environment Variables

#### Backend (`packages/server/.env`)
```env
MONGO_URI=your_mongodb_connection_string
AUTH0_AUDIENCE=http://localhost:4000/
AUTH0_ISSUER_URL=https://your-auth0-domain.auth0.com/
FRONTEND_URL=http://localhost:5173
```

#### Frontend (`packages/client/.env`)
```env
VITE_API_URL=http://localhost:4000/api
VITE_AUTH0_DOMAIN=your-auth0-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your_auth0_client_id
VITE_AUTH0_AUDIENCE=http://localhost:4000/
```

---

## 🎯 Features

### ✅ Core Functionality
- **CRUD Operations**: Create, Read, Update, Delete tasks
- **Authentication**: Secure Auth0 integration with JWT
- **State Machine**: Tasks follow PENDING → IN_PROGRESS → DONE → ARCHIVED
- **Ownership**: Users can only manage their own tasks
- **Validation**: Zod schemas for data consistency

### ✅ Advanced Requirements (Mid-Level)
- **Idempotency**: Mark as Done endpoint is idempotent
- **Concurrency Handling**: Optimistic concurrency control with Mongoose
- **API Logging**: Middleware logs all activities with timestamp and user
- **Error Handling**: Comprehensive error messages and validation

### ✅ UI/UX
- **Material UI**: Professional component library
- **Loading States**: Indicators for async operations
- **Responsive Design**: Works on all screen sizes
- **Real-time Updates**: React Query for automatic cache invalidation

---

## 🧪 Testing

### Backend Unit Tests (Jest)
```bash
cd packages/server
npx jest

# Run with coverage
npx jest --coverage
```

**Tests included:**
- ✅ Create task endpoint
- ✅ Mark as done (happy path)
- ✅ Idempotency verification

### Frontend E2E Tests (Cypress)
```bash
# Start the application first
pnpm dev

# In another terminal, run Cypress
cd packages/client
pnpm cypress:open    # Interactive mode
pnpm e2e:test        # Headless mode
```

**Tests included:**
- ✅ Application loads without errors
- ✅ UI structure validation
- ✅ Material UI integration

### Run All Validations
```bash
# Lint, type-check, and build
pnpm run validate
```

---

## 📜 Available Scripts

### Root Level
```bash
pnpm dev           # Start all packages in parallel
pnpm build         # Build all packages
pnpm lint          # Lint all packages
pnpm validate      # Run linting, type-checking, and build
```

### Client Package
```bash
pnpm dev           # Start Vite dev server
pnpm build         # Build for production
pnpm lint          # Run ESLint
pnpm cypress:open  # Open Cypress UI
pnpm e2e:test      # Run E2E tests headless
```

### Server Package
```bash
pnpm dev           # Start Express server with hot reload
pnpm build         # Compile TypeScript
pnpm lint          # Run ESLint
npx jest           # Run unit tests
```

---

## 🏗️ Architecture

### Tech Stack

#### Frontend
- **React** 18 with TypeScript
- **Vite** for fast development
- **Material UI** for components
- **React Query** for state management
- **Auth0 React SDK** for authentication
- **Axios** for HTTP requests
- **Zod** for validation

#### Backend
- **Express** with TypeScript
- **MongoDB** with Mongoose
- **Auth0** JWT validation
- **Zod** for schema validation
- **CORS** configured for security

#### Shared
- **Zod schemas** for type safety across frontend and backend

### State Machine

Tasks follow a strict state machine:
```
PENDING → IN_PROGRESS → DONE → ARCHIVED
   ↓           ↓
   └───────────┘
```

**Valid Transitions:**
- `PENDING` → `IN_PROGRESS`, `DONE`
- `IN_PROGRESS` → `DONE`, `PENDING`
- `DONE` → `ARCHIVED`
- `ARCHIVED` → (final state, no transitions)

**Business Rules:**
- Only the task owner can modify their tasks
- Tasks marked as `DONE` cannot be edited (except title for typo fixes)
- Invalid state transitions are rejected by the backend

---

## 🔐 Authentication Flow

1. User clicks "Login with Auth0"
2. Auth0 handles authentication
3. Frontend receives JWT token
4. Token is sent with every API request
5. Backend validates JWT and extracts user info
6. User is auto-created in MongoDB on first login

---

## 📊 API Endpoints

### Tasks
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/done` - Mark task as done (idempotent)

### Auth
- `POST /api/auth/sync` - Sync Auth0 user with database

All endpoints require `Authorization: Bearer <token>` header.

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 4000 (server)
npx kill-port 4000

# Kill process on port 5173 (client)
npx kill-port 5173
```

### MongoDB Connection Issues
- Verify `MONGO_URI` in `.env`
- Check network access in MongoDB Atlas
- Ensure IP whitelist includes your IP

### Auth0 Issues
- Verify callback URLs in Auth0 dashboard
- Check `VITE_AUTH0_DOMAIN` and `VITE_AUTH0_CLIENT_ID`
- Clear browser cache/cookies

---

## 📝 Code Quality

- **TypeScript** strict mode enabled
- **ESLint** for code linting
- **Prettier** for code formatting
- **Husky** for pre-commit hooks
- **Zod** for runtime validation

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd packages/client
pnpm build
# Deploy dist/ folder
```

### Backend (Heroku/Railway/Render)
```bash
cd packages/server
pnpm build
# Deploy dist/ folder
# Set environment variables
```

---

## 👨‍💻 Author

Kevin Josue

**Technical Test for:** Insightt Full Stack Position

---

## 📄 License

MIT

---

## 🔗 Additional Documentation

- [Testing Guide](./TESTING.md) - Detailed testing instructions
- [GitHub Setup](./GITHUB.md) - How to push to GitHub
