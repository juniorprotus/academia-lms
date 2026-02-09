# Academia LMS

A modern Learning Management System (LMS) built with React, Node.js, Express, and MongoDB. Features user authentication, course management, gamification, and parent dashboard for tracking student progress.

## Features

- **User Authentication**: Secure JWT-based authentication with role-based access (Student, Instructor, Admin, Parent)
- **Course Management**: Create, browse, and enroll in courses
- **Gamification**: Points system and achievements to motivate learners
- **Parent Dashboard**: Monitor student progress, courses, and achievements
- **Responsive Design**: Modern UI built with React and Tailwind CSS
- **RESTful API**: Well-structured backend API

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router
- **Backend**: Node.js, Express.js, MongoDB (MongoDB Atlas)
- **Authentication**: JWT, bcryptjs
- **Database**: MongoDB Atlas (Free Tier)

## Prerequisites

- Node.js 18+ 
- MongoDB Atlas account (free tier)
- Git

## Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd academia-lms
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/academia_lms
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

**Get MongoDB Atlas Connection String:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account (no credit card required)
3. Create a new cluster (M0 Sandbox - free tier)
4. Click "Connect" → "Drivers" → "Node.js"
5. Copy the connection string and replace `username`, `password`, and `cluster` with your values

**Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Deployment (Free Tier - No Credit Card Required)

### Option 1: Vercel (Frontend) + Render (Backend) - RECOMMENDED

#### Deploy Backend to Render

1. Go to [Render](https://render.com/) and create a free account
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `academia-lms-api`
   - **Runtime**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Plan**: Free
5. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Your generated JWT secret
   - `CORS_ORIGIN`: Your Vercel frontend URL (add after deploying frontend)
   - `NODE_ENV`: `production`
6. Click "Create Web Service"

**Note**: Render free tier spins down after 15 minutes of inactivity. First request after spin-down may take 30-60 seconds.

#### Deploy Frontend to Vercel

1. Go to [Vercel](https://vercel.com/) and create a free account
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   - `VITE_API_URL`: Your Render backend URL (e.g., `https://academia-lms-api.onrender.com`)
6. Click "Deploy"

**Update CORS**: After deploying frontend, update the `CORS_ORIGIN` in Render with your Vercel URL.

### Option 2: Netlify (Frontend) + Railway (Backend)

#### Deploy Backend to Railway

1. Go to [Railway](https://railway.app/) and create a free account
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables in Railway dashboard:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Your JWT secret
   - `CORS_ORIGIN`: Your Netlify frontend URL
   - `NODE_ENV`: `production`
5. Railway will auto-detect Node.js and deploy

**Note**: Railway free tier has usage limits but doesn't sleep like Render.

#### Deploy Frontend to Netlify

1. Go to [Netlify](https://www.netlify.com/) and create a free account
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub and select your repository
4. Configure build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Add environment variable:
   - `VITE_API_URL`: Your Railway backend URL
6. Click "Deploy site"

### Option 3: Cyclic.sh (Backend) + Surge.sh (Frontend)

#### Deploy Backend to Cyclic

1. Go to [Cyclic](https://www.cyclic.sh/) and sign in with GitHub
2. Click "Deploy" and select your repository
3. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Your JWT secret
   - `CORS_ORIGIN`: `*` (or your frontend URL)
   - `NODE_ENV`: `production`
4. Cyclic auto-deploys on every push

#### Deploy Frontend to Surge.sh

```bash
cd frontend
npm run build
npx surge dist
```
Follow prompts to create account and deploy.

## Environment Variables Reference

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/academia_lms` |
| `JWT_SECRET` | Secret key for JWT signing | Random 64-char hex string |
| `PORT` | Server port (Render/Railway override this) | `5000` |
| `CORS_ORIGIN` | Allowed frontend origin(s) | `https://your-app.vercel.app` |
| `NODE_ENV` | Environment mode | `development` or `production` |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `https://api.example.com` or `http://localhost:5000` |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course (Instructor/Admin)
- `PUT /api/courses/:id` - Update course (Instructor/Admin)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin)
- `GET /api/courses/user/enrolled` - Get user's enrolled courses

### Gamification
- `GET /api/gamification/points` - Get user points
- `GET /api/gamification/achievements` - Get all achievements
- `GET /api/gamification/achievements/user` - Get user's achievements

### Parents
- `GET /api/parents/students` - Get linked students
- `GET /api/parents/students/:id/courses` - Get student's courses
- `GET /api/parents/students/:id/achievements` - Get student's achievements
- `GET /api/parents/students/:id/profile` - Get student's profile

### Health Check
- `GET /api/health` - API status check
- `GET /` - API info

## Troubleshooting

### MongoDB Connection Issues
- Verify your IP is whitelisted in MongoDB Atlas Network Access
- Check that your connection string is correct
- Ensure password doesn't contain special characters that need URL encoding

### CORS Errors
- Update `CORS_ORIGIN` in backend with exact frontend URL
- For multiple origins, use comma-separated values
- Use `*` only for development, never in production

### Build Failures
- Ensure Node.js version is 18+
- Check that all environment variables are set
- Verify `VITE_API_URL` doesn't have trailing slash

### Free Tier Limitations

| Platform | Limitations |
|----------|-------------|
| **MongoDB Atlas** | 512MB-1GB storage, 100-200 connections |
| **Render** | Sleeps after 15min inactivity, 512MB RAM |
| **Railway** | $5/month free credit, usage-based |
| **Vercel** | 100GB bandwidth, 10s serverless functions |
| **Netlify** | 100GB bandwidth, 300 build minutes/month |

## Project Structure

```
academia-lms/
├── backend/
│   ├── middleware/      # Express middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── package.json
├── frontend/
│   ├── src/             # React components
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── vercel.json          # Vercel config
├── render.yaml          # Render config
├── netlify.toml         # Netlify config
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For issues and questions:
- Check the troubleshooting section above
- Review platform-specific documentation
- Open an issue in the GitHub repository

---

**Happy Learning! 🎓**
