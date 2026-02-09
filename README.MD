# Academia LMS

The Learning Management System (LMS) is a web-based platform designed to facilitate the management and delivery of educational content. This system allows instructors to create and manage courses, assignments, and quizzes, while students can access materials, submit assignments, and track their progress. The goal is to provide an intuitive and efficient way for educational institutions to manage their online courses.

## Features

- **User Authentication**: User registration, login, and role-based access (Student, Instructor, Admin).
- **Course Management**: Instructors can create, edit, and manage courses, including course descriptions, modules, and multimedia content.
- **Enrollment and Progress Tracking**: Students can enroll in courses and track their learning progress.
- **Gamification**: Achievements and points system to motivate learners.
- **Responsive Design**: Built with React and Tailwind CSS for a modern, mobile-friendly interface.

## Technologies Used

- **Frontend**: React.js, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js, RESTful APIs
- **Database**: MySQL
- **Authentication**: JWT, bcrypt

## Prerequisites

- Node.js (version 16 or higher)
- MySQL database (free tier available via PlanetScale)
- Git

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd academia-lms
   ```

2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd ../frontend
   npm install
   ```

## Environment Setup

1. Create a `.env` file in the `backend` directory with the following variables:
   ```
   DB_HOST=<your-database-host>
   DB_USER=<your-database-user>
   DB_PASSWORD=<your-database-password>
   DB_NAME=academia_lms
   JWT_SECRET=<your-jwt-secret>
   PORT=5000
   ```

   For free tier hosting:
   - **Database**: Use [PlanetScale](https://planetscale.com/) for a free MySQL database. Create a database and get the connection details.
   - **JWT_SECRET**: Generate a random string for JWT signing.

## Database Setup

1. Connect to your MySQL database (using PlanetScale dashboard or MySQL client).
2. Run the SQL script in `backend/database/schema.sql` to create the tables and insert sample data.

## Running the Application

1. Start the backend server:
   ```
   cd backend
   npm start
   ```
   The server will run on `http://localhost:5000`.

2. Start the frontend development server:
   ```
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (default Vite port).

3. Open your browser and navigate to `http://localhost:5173` to access the application.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create a new course (Instructor/Admin only)
- `GET /api/courses/:id` - Get course details
- `PUT /api/courses/:id` - Update course (Instructor/Admin only)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin only)

### Gamification
- `GET /api/gamification/achievements` - Get all achievements
- `GET /api/gamification/user-achievements` - Get user's achievements

### Health Check
- `GET /api/health` - Check API status

## Deployment (Free Tier Options)

- **Frontend**: Deploy to [Vercel](https://vercel.com/) for free. Connect your GitHub repo and deploy automatically.
- **Backend**: Deploy to [Render](https://render.com/) or [Railway](https://railway.app/) for free Node.js hosting.
- **Database**: Use [PlanetScale](https://planetscale.com/) for free MySQL hosting (1 database, 1GB storage, 100M row reads/month).

### Free Tier Considerations

- **Database Limits**: PlanetScale free tier has 1GB storage and 100M row reads/month. For a small LMS, this should be sufficient for hundreds of users.
- **Backend Limits**: Render free tier sleeps after 15 minutes of inactivity (wakes up on request). Railway has no such limits but has usage quotas.
- **Scalability**: The app is designed to be lightweight and should handle moderate usage within free tier limits.
- **Environment Variables**: Set all required env vars in your hosting platform's dashboard.

Update your frontend API calls to point to the deployed backend URL.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes and test thoroughly.
4. Submit a pull request.

## License

This project is licensed under the ISC License.
