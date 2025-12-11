# DevOps Interview Example Repo

This repository includes a minimal full-stack example for interview exercises:

- **Frontend:** A simple React app built with Vite in `frontend/`.
- **Backend:** A lightweight Node.js/Express API in `backend/`.
- **Infrastructure placeholder:** An `infra/` folder where candidates can add Terraform or CloudFormation during the interview.

## Prerequisites
- Node.js (LTS recommended)
- npm

## Running locally
Open two terminals:
1. **Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   The API will start on http://localhost:4000.

2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Vite will start a dev server (by default on http://localhost:5173) and proxy `/api` requests to the backend on port 4000.

The frontend calls the backend at `/api`, so ensure the API is running before loading the app.

## Infrastructure
The `infra/` directory is intentionally minimal. During the interview, you'll add Terraform or CloudFormation here to sketch how you'd run the system in production. It doesn't need to be fully deployable—just realistic enough to discuss.
