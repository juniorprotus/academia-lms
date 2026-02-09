const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
let db;

async function initializeDatabase() {
    try {
        db = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log('Connected to MySQL database');

        // Make db available to routes
        app.use((req, res, next) => {
            req.db = db;
            next();
        });

        // Routes
        const authRoutes = require('./routes/auth');
        const courseRoutes = require('./routes/courses');
        const gamificationRoutes = require('./routes/gamification');
        const parentRoutes = require('./routes/parents');

        app.use('/api/auth', authRoutes);
        app.use('/api/courses', courseRoutes);
        app.use('/api/gamification', gamificationRoutes);
        app.use('/api/parents', parentRoutes);

        // Health check
        app.get('/api/health', (req, res) => {
            res.json({ status: 'OK', message: 'Academia LMS API is running' });
        });

        // Error handling middleware
        app.use((err, req, res, next) => {
            console.error(err.stack);
            res.status(500).json({ error: 'Something went wrong!' });
        });

        // 404 handler
        app.use('*', (req, res) => {
            res.status(404).json({ error: 'Route not found' });
        });

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
}

// Initialize the database and start the server
initializeDatabase();
