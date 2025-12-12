# Deployment Guide (Vercel)

This project is a **Static Frontend Portfolio** built with **Vite + React**. 
Since it does not rely on a backend server (it uses `mailto:` links for contact), deployment is straightforward.

## 1. Prerequisites
- A [GitHub](https://github.com/) account.
- A [Vercel](https://vercel.com/) account.
- Your project code pushed to a GitHub repository.

## 2. Deploying to Vercel
1. **Login to Vercel**: Go to [vercel.com](https://vercel.com) and log in.
2. **Add New Project**:
   - Click **Add New...** -> **Project**.
   - Select **Continue with GitHub**.
   - Grant permissions if asked, and select your repository (`portfolio` or whatever you named it).
3. **Configure Project**:
   - **Framework Preset**: Vercel should automatically detect **Vite**. If not, select **Vite** from the dropdown.
   - **Root Directory**: Leave as `./` (default).
   - **Build Command**: Leave as `vite build` (or `npm run build`).
   - **Output Directory**: Leave as `dist`.
   - **Environment Variables**: You don't have any sensitive `.env` keys for this static version, so you can skip this.
4. **Deploy**:
   - Click **Deploy**.
   - Wait for the build to complete (usually < 1 minute).

## 3. Backend Deployment
**Note:** This project currently **does not have a backend server**. Use the frontend deployment steps above.

If you decide to add a backend later (e.g., a Node.js API):
1. Create a `api/` directory using Vercel Serverless Functions.
2. Or deploy a separate backend repo to a service like **Render** or **Heroku**.
3. Update your frontend environment variables to point to that backend URL.

For now, just deploy the frontend and you are good to go!
