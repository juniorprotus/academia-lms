const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration for production
const corsOptions = {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Database connection
let db;
let client;

async function initializeDatabase() {
    try {
        // Use connection string from environment variable
        const mongoUri = process.env.MONGODB_URI;
        
        if (!mongoUri) {
            console.error('MONGODB_URI environment variable is not set');
            console.error('Please set your MongoDB Atlas connection string in the .env file');
            process.exit(1);
        }

        client = new MongoClient(mongoUri, {
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });

        await client.connect();
        db = client.db('academia_lms');

        console.log('Connected to MongoDB Atlas');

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

        // Health check endpoint
        app.get('/api/health', (req, res) => {
            res.json({ 
                status: 'OK', 
                message: 'Academia LMS API is running',
                timestamp: new Date().toISOString(),
                environment: process.env.NODE_ENV || 'development'
            });
        });

        // Root endpoint
        app.get('/', (req, res) => {
            res.json({
                message: 'Welcome to Academia LMS API',
                version: '1.0.0',
                health: '/api/health',
                documentation: 'See README.md for API documentation'
            });
        });

        // Error handling middleware
        app.use((err, req, res, next) => {
            console.error('Error:', err.stack);
            res.status(500).json({ 
                error: 'Something went wrong!',
                message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
            });
        });

        // 404 handler
        app.use('*', (req, res) => {
            res.status(404).json({ 
                error: 'Route not found',
                path: req.originalUrl
            });
        });

        // Graceful shutdown
        process.on('SIGTERM', async () => {
            console.log('SIGTERM received, closing MongoDB connection...');
            if (client) {
                await client.close();
            }
            process.exit(0);
        });

        process.on('SIGINT', async () => {
            console.log('SIGINT received, closing MongoDB connection...');
            if (client) {
                await client.close();
            }
            process.exit(0);
        });

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
        });

    } catch (error) {
        console.error('Database connection failed:', error.message);
        console.error('Please check your MONGODB_URI environment variable');
        process.exit(1);
    }
}

// Initialize the database and start the server
initializeDatabase();
