const express = require('express');
const Course = require('../models/Course');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all courses
router.get('/', async (req, res) => {
    try {
        const courseModel = new Course(req.db);
        const courses = await courseModel.getAll();
        res.json({ courses });
    } catch (error) {
        console.error('Get courses error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get course by ID
router.get('/:id', async (req, res) => {
    try {
        const courseModel = new Course(req.db);
        const course = await courseModel.getById(req.params.id);

        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        res.json({ course });
    } catch (error) {
        console.error('Get course error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Enroll in course
router.post('/:id/enroll', authenticateToken, async (req, res) => {
    try {
        const courseModel = new Course(req.db);
        const result = await courseModel.enroll(req.user.id, req.params.id);
        res.json(result);
    } catch (error) {
        console.error('Enrollment error:', error);
        if (error.message === 'Already enrolled in this course') {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get user's enrolled courses
router.get('/user/enrolled', authenticateToken, async (req, res) => {
    try {
        const courseModel = new Course(req.db);
        const courses = await courseModel.getUserCourses(req.user.id);
        res.json({ courses });
    } catch (error) {
        console.error('Get enrolled courses error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update course progress
router.put('/:id/progress', authenticateToken, async (req, res) => {
    try {
        const { progress } = req.body;

        if (progress < 0 || progress > 100) {
            return res.status(400).json({ error: 'Progress must be between 0 and 100' });
        }

        const courseModel = new Course(req.db);
        await courseModel.updateProgress(req.user.id, req.params.id, progress);

        res.json({ message: 'Progress updated successfully' });
    } catch (error) {
        console.error('Update progress error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
