# Bajaj Finserv Health Challenge (BFHL) - Fullstack Project

Hey there! This is my submission for the Bajaj Finserv Health Limited (BFHL) developer challenge. I've built a Node.js/Express backend API and a React/Vite frontend client. 

### My Details
- **Name:** Shalini Bhadouriya
- **Email:** shalinibhadouriya230308@acropolis.in
- **Roll Number:** 0827RL231058

---

## What's in this Project?

This repository contains two main folders:
1. **`backend/`**: Express API exposing the `/bfhl` endpoint.
   - `GET /bfhl`: Returns a hardcoded operation code `{"operation_code": 1}`.
   - `POST /bfhl`: Processes a JSON payload (arrays of characters/numbers) and checks for primes, identifies the highest lowercase alphabet, and validates base64-encoded files.
2. **`frontend/`**: React application using Vite.
   - Users can input JSON data to query the API.
   - Dynamic filters let you toggle which response data to view (Numbers, Alphabets, or the Highest Lowercase Alphabet).
   - Designed with a clean, dark-mode CSS theme.
   - The webpage title is configured to display my roll number (`0827RL231058`).

---

## Getting Started Locally

Here is how you can set it up and run it on your own machine.

### 1. Backend Setup
Make sure you have Node.js installed.
```bash
cd backend
npm install
npm start
```
By default, the server will start up on `http://localhost:5000`.

### 2. Frontend Setup
In a new terminal window, spin up the React development server:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Deployment & Hosting

The code is pre-configured to be hosted easily on cloud platforms:
- **Backend (Vercel)**: I've included a `vercel.json` file in the backend folder. You can directly import the `backend` subdirectory to Vercel and it will host it as serverless functions.
- **Frontend (Netlify/Vercel)**: Import the `frontend` subdirectory. The build command is `npm run build` and the output folder is `dist`.
- **Connecting them**: Once deployed, you can paste your live backend API URL into the configuration field on the frontend UI to test the live connection!
