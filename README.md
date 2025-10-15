# Product Panel - Fullstack (React + Express)

This project is a product management dashboard with authentication, built using React (frontend) and Express (backend). It allows you to manage products and users, with protected login and local persistence.

## Features
- **Protected login**: Only registered users can access the dashboard.
- **Product management**: Create, edit, filter, and list products.
- **Local persistence**: Data is stored in a `db.json` file.
- **Modern UI**: Styled with Tailwind CSS.
- **Route protection**: Dashboard access only for authenticated users.

## Project Structure
```
backend/
  db.json           # Local database (users and products)
  package.json      # Backend dependencies
  server.js         # Express server
frontend/
  src/
    hooks/          # Custom hooks (useAuth, useProducts)
    contexts/       # Global contexts (Auth, Products)
    components/     # UI components and protected routes
    pages/          # Main views (Login, Dashboard)
    services/       # API and authentication logic
    types/          # TypeScript types
  public/           # Static files
  package.json      # Frontend dependencies
  tailwind.config.js# Tailwind configuration
  vite.config.ts    # Vite configuration
```

## Installation

### 1. Clone the repository
```bash
git clone <repo-url>
cd <project-folder>
```

### 2. Install dependencies
#### Backend
```bash
cd backend
npm install
```
#### Frontend
```bash
cd ../frontend
npm install
```

### 3. Start the backend
```bash
cd backend
node server.js
```
The backend runs at `http://localhost:4000`.

### 4. Start the frontend
```bash
cd frontend
npm run dev
```
The frontend runs at `http://localhost:5173` (default Vite port).

## Test User
In `backend/db.json` you have a default user:
- **Email:** admin@test.com
- **Password:** pass123

## Usage
1. Go to `/login` and use the test user credentials.
2. After logging in, you will access the product dashboard.
3. You can create, edit, filter, and list products.
4. The token and user are stored in localStorage to keep the session active.

## Customization
- You can add more users and products by editing `db.json`.
- Styles can be modified in CSS and Tailwind files.

## Stack
- **Frontend:** React, Vite, Tailwind CSS, TypeScript
- **Backend:** Express, Node.js, local JSON

## Useful Scripts
- `npm run dev` (frontend): Starts the React development server.
- `node server.js` (backend): Starts the Express server.


