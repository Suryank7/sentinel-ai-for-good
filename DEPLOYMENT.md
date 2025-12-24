# 🚀 Deployment Guide: Supply Chain Sentinel

Since you already have the code on GitHub, follow these exact steps to get your project live.

## Phase 1: The Backend (Render.com)
*This is the "Brain". We deploy this first to get the API URL.*

1.  **Sign Up/Login** to [Render.com](https://render.com/).
2.  Click **"New +"** -> **"Web Service"**.
3.  Connect your **GitHub Repository**.
4.  **Configure Settings**:
    *   **Name**: `sentinel-backend` (or similar)
    *   **Root Directory**: `backend` (Important!)
    *   **Runtime**: `Python 3`
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5.  Click **"Create Web Service"**.
6.  **Wait**: It will take 2-3 minutes.
7.  **Copy URL**: Once live, look for the URL at the top left (e.g., `https://sentinel-backend-xyz.onrender.com`).
    *   *Test it*: Go to `YOUR_URL/docs`. If you see the Swagger UI, it works!

## Phase 2: The Frontend (Vercel)
*This is the "Face". It needs to know where the Brain is.*

1.  **Sign Up/Login** to [Vercel.com](https://vercel.com/).
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your **GitHub Repository**.
4.  **Configure Project**:
    *   **Framework Preset**: Vite (should auto-detect).
    *   **Root Directory**: Click "Edit" and select `frontend`.
5.  **Environment Variables** (Crucial Step):
    *   Click **"Environment Variables"** section.
    *   **Key**: `VITE_API_URL`
    *   **Value**: `https://YOUR-RENDER-URL.onrender.com/api/v1` (Paste the URL from Phase 1 and add `/api/v1` at the end).
6.  Click **"Deploy"**.

## Phase 3: Final Check
1.  Open your new Vercel URL (e.g., `https://ai-for-good.vercel.app`).
2.  Check the Console (F12) if data isn't loading.
3.  **Crisis Test**: Try the "Simulate Crisis" button to make sure the backend is responding.

## Troubleshooting
*   **Database Reset**: Since we use SQLite on the free tier, the database resets when the Render server sleeps (after inactivity).
    *   *Fix*: Just hit the `/docs` endpoint or reload the page to wake it up before your demo.
*   **CORS Errors**: If you see "CORS" in the console, ensure `backend/main.py` allows all origins (`[*]`).

**Good Luck!** 🦅
