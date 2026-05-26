# Lead Management Dashboard

A full-stack lead management dashboard for tracking leads, campaigns, users, and invoices. The project contains a React/Vite frontend and an Express backend connected to Firebase.

## Features

- Firebase authentication with protected app routes
- Lead dashboard for viewing and managing lead data
- Campaign management screen
- Admin panel for administrative workflows
- Invoice page
- Responsive UI built with Tailwind CSS and Radix UI components
- Express backend initialized with Firebase Admin SDK

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Radix UI
- React Router
- Firebase client SDK
- Axios

### Backend

- Node.js
- Express
- Firebase Admin SDK
- CORS
- dotenv

## Project Structure

```text
.
+-- backend/          # Express API and Firebase Admin setup
`-- leadsss-main/     # React + Vite frontend
```

## Prerequisites

- Node.js 18 or newer
- npm
- Firebase project credentials

## Getting Started

Clone the repository:

```bash
git clone <repository-url>
cd tempo-canva
```

Install frontend dependencies:

```bash
cd leadsss-main
npm install
```

Install backend dependencies:

```bash
cd ../backend
npm install
```

## Environment Variables

### Frontend

Create a `.env` file inside `leadsss-main/`:

```env
VITE_BACKEND_URL=http://localhost:3000
```

The Firebase client configuration is currently defined in:

```text
leadsss-main/src/lib/firebase.ts
```

### Backend

Create a `.env` file inside `backend/`:

```env
PORT=3000
```

The backend uses Firebase Admin credentials. Keep service account JSON files private and do not commit real secrets to GitHub.

## Running Locally

Start the backend:

```bash
cd backend
node index.js
```

The backend runs on:

```text
http://localhost:3000
```

Start the frontend in a second terminal:

```bash
cd leadsss-main
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Frontend Routes

- `/login` - user login
- `/signup` - user registration
- `/` - protected leads dashboard
- `/campaings` - protected campaigns page
- `/admin` - protected admin panel
- `/invoice` - protected invoice page

## Available Scripts

Run these from `leadsss-main/`:

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

Run these from `backend/`:

```bash
npm test
```

## Build

Create a production frontend build:

```bash
cd leadsss-main
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Security Notes

- Do not commit `.env` files.
- Do not commit Firebase service account JSON files.
- Rotate any credentials that were previously pushed to a public repository.

## License

This project is currently licensed under the ISC license for the backend package.
