# Deployment Instructions for Railway

This guide provides step-by-step instructions for deploying the AdminDashboard application on Railway. The application consists of a React frontend and an Express.js backend with MongoDB.

## Prerequisites

- A Railway account (sign up at [railway.app](https://railway.app))
- A GitHub repository containing this project
- Node.js and npm installed locally (for testing)

## Project Structure

- **Frontend**: React app built with Vite, located in the root directory
- **Backend**: Express.js API, located in the `backend/` directory
- **Database**: MongoDB (can use Railway's built-in MongoDB or an external instance)

## Deploying the Backend

1. **Create a New Project on Railway**:
   - Log in to your Railway dashboard
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account and select the repository containing this project

2. **Configure the Backend Service**:
   - Railway should automatically detect it as a Node.js project
   - If not, set the following:
     - **Root Directory**: `backend`
     - **Build Command**: `npm install` (Railway runs this by default)
     - **Start Command**: `npm start`

3. **Set Up MongoDB**:
   - Option 1: Use Railway's built-in MongoDB
     - In your Railway project, go to the "Database" tab
     - Add a MongoDB database
     - Railway will provide a `DATABASE_URL` environment variable
   - Option 2: Use an external MongoDB instance (e.g., MongoDB Atlas)
     - You'll need to provide your own connection string

4. **Environment Variables**:
   - In the Railway dashboard, go to your backend service settings
   - Add the following environment variables:
     - `MONGO_URI`: Your MongoDB connection string (e.g., from Railway's database or external)
     - `PORT`: `5000` (or any port, Railway assigns dynamically but this is for consistency)
   - If your app uses additional variables, add them here

5. **Deploy**:
   - Push your code to GitHub
   - Railway will automatically build and deploy the backend
   - Note the backend URL (e.g., `https://your-backend.railway.app`)

## Deploying the Frontend

1. **Create a New Project on Railway** (separate from backend):
   - Repeat the "New Project" steps above for the same repository

2. **Configure the Frontend Service**:
   - Railway should detect it as a Node.js project
   - Set the following:
     - **Root Directory**: `.` (root of the repo)
     - **Build Command**: `npm run build`
     - **Start Command**: `npm run preview` (to serve the built static files)
   - Alternatively, for static sites, you can use Railway's static site deployment:
     - Set **Build Command**: `npm run build`
     - Set **Publish Directory**: `dist` (Vite's default build output)

3. **Environment Variables** (if needed):
   - If your frontend needs environment variables (e.g., API base URL), add them:
     - `VITE_API_BASE_URL`: The URL of your deployed backend (e.g., `https://your-backend.railway.app`)

4. **Deploy**:
   - Push your code to GitHub
   - Railway will build the frontend and serve it
   - Note the frontend URL (e.g., `https://your-frontend.railway.app`)

## Connecting Frontend to Backend

- Update your frontend code to use the deployed backend URL instead of localhost
- For example, in your API calls, change `http://localhost:5000` to `https://your-backend.railway.app`

## Example .env File for Local Development

Create a `backend/.env` file with the following variables for local testing:

```
MONGO_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/your-database?retryWrites=true&w=majority
PORT=5000
```

Replace the `MONGO_URI` with your local or Atlas MongoDB connection string.

## Additional Notes

- Railway provides free tiers for small projects
- Monitor your deployments in the Railway dashboard
- If you encounter issues, check the build logs in Railway
- For production, consider setting up proper CORS and security measures
- Railway automatically handles HTTPS certificates

## Troubleshooting

- **Build Failures**: Ensure all dependencies are listed in `package.json`
- **Database Connection**: Verify your `MONGO_URI` is correct and accessible
- **Port Issues**: Railway assigns ports dynamically; use the provided `PORT` variable if needed
- **CORS Errors**: Configure CORS in your Express app to allow requests from your frontend domain