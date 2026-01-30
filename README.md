# User Listing Application

A full-stack application with React frontend and Express backend.

## Project Structure

```
PERSONAL/
├─ backend/
│  ├─ node_modules/
│  ├─ src/
│  │  ├─ app.js
│  │  ├─ server.js
│  │  ├─ routes/
│  │  ├─ controllers/
│  │  ├─ services/
│  │  ├─ models/
│  │  └─ middlewares/
│  ├─ .gitignore
│  ├─ .env
│  ├─ env.example
│  └─ package.json
│
├─ frontend/
│  ├─ node_modules/
│  ├─ src/
│  ├─ .gitignore
│  ├─ index.html
│  ├─ vite.config.js
│  └─ package.json
│
└─ README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

Or install separately:
```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies
cd ../backend && npm install
```

### Running the Application

#### Run both frontend and backend:
```bash
npm run dev
```

#### Run separately:

**Frontend only:**
```bash
npm run dev:frontend
# or
cd frontend && npm run dev
```

**Backend only:**
```bash
npm run dev:backend
# or
cd backend && npm run dev
```

### Build for Production

```bash
npm run build
```

This will build the frontend application.

## API Endpoints

The backend API runs on `http://localhost:5000` by default.

- `GET /api/health` - Health check
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

## Environment Variables

Backend environment variables can be set in `backend/.env`:
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Technologies

### Frontend
- React 18
- Vite
- Zustand (State Management)
- CSS3

### Backend
- Node.js
- Express.js
- CORS

## Frontend Architecture

The frontend uses **Zustand** for state management:

- **Store**: `frontend/src/store/userStore.js` - Centralized state management for users
- **API Service**: `frontend/src/services/api.js` - Handles all backend API calls
- **Components**: React components that consume the Zustand store

### State Management Flow

1. Components call Zustand store actions (e.g., `fetchUsers()`, `createUser()`)
2. Store actions call API service methods
3. API service makes HTTP requests to backend
4. Store updates state based on API responses
5. Components automatically re-render when state changes

## Development Notes

- The frontend uses Vite's proxy feature to forward `/api/*` requests to the backend during development
- Make sure both frontend and backend are running for full functionality
- Backend runs on `http://localhost:5000`
- Frontend runs on `http://localhost:5173` (Vite default)
