# Link Shortener — Frontend

React + Vite frontend for the Link Shortener platform (Version 1).

## Tech Stack
- React 18+
- Vite
- React Router DOM
- Axios
- Lucide React icons
- JavaScript (not TypeScript)

## Features (V1)
- Register / Login pages
- Email verification page
- Forgot Password / Reset Password pages
- Shorten link form
- Dashboard: list my links with click counts + delete
- Analytics: total links, total clicks, clicks today, top links
- Protected routes (login required, verified email required)
- JWT stored in `localStorage`, sent via `Authorization: Bearer` header

## Prerequisites
- Node.js LTS
- npm

## Setup
```powershell
npm install
npm install react-router-dom axios lucide-react
```

## Run
```powershell
npm run dev
```

Frontend runs at `http://localhost:5173`

## Environment
Create `.env` in this folder:
```env
VITE_API_URL=http://localhost:8080
```

## Project Structure
```
src/
  api/          # axios instance + API functions
  components/   # Navbar, ProtectedRoute, LinkCard
  context/      # AuthContext (global auth state)
  pages/        # Login, Register, Verify, Forgot, Reset, Shorten, Dashboard, Analytics
  App.jsx       # Routes
  main.jsx      # Entry point
```

## Backend
Expects Spring Boot backend running at `http://localhost:8080`.

See `agent.md` in the project root for full plan.