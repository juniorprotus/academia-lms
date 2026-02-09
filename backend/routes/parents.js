const express = require('express');
const User = require('../models/User');
const Course = require('../models/Course');
const Achievement = require('../models/Achievement');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Middleware to check if user is a parent
const requireParent = (req, res, next) => {
    if (req.user.role !== 'parent') {
        return res.status(403).json({ error: 'Access denied. Parent role required.' });
    }
    next();
};

// Get parent's linked students
router.get('/students', authenticateToken, requireParent, async (req, res) => {
    try {
        const userModel = new User(req.db);
        const students = await userModel.getParentStudents(req.user.id);
        res.json({ students });
    } catch (error) {
        console.error('Get students error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get specific student's enrolled courses and progress
router.get('/students/:studentId/courses', authenticateToken, requireParent, async (req, res) => {
    try {
        const userModel = new User(req.db);
        const courseModel = new Course(req.db);

        // Verify the student is linked to this parent
        const students = await userModel.getParentStudents(req.user.id);
        const isLinked = students.some(student => student.id == req.params.studentId);

        if (!isLinked) {
            return res.status(403).json({ error: 'Access denied. Student not linked to this parent.' });
        }

        // Get student's enrolled courses with progress
        const courses = await courseModel.getUserCourses(req.params.studentId);
        res.json({ courses });
    } catch (error) {
        console.error('Get student courses error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get specific student's achievements
router.get('/students/:studentId/achievements', authenticateToken, requireParent, async (req, res) => {
    try {
        const userModel = new User(req.db);
        const achievementModel = new Achievement(req.db);

        // Verify the student is linked to this parent
        const students = await userModel.getParentStudents(req.user.id);
        const isLinked = students.some(student => student.id == req.params.studentId);

        if (!isLinked) {
            return res.status(403).json({ error: 'Access denied. Student not linked to this parent.' });
        }

        // Get student's achievements
        const achievements = await achievementModel.getUserAchievements(req.params.studentId);
        res.json({ achievements });
    } catch (error) {
        console.error('Get student achievements error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get specific student's profile and stats
router.get('/students/:studentId/profile', authenticateToken, requireParent, async (req, res) => {
    try {
        const userModel = new User(req.db);

        // Verify the student is linked to this parent
        const students = await userModel.getParentStudents(req.user.id);
        const isLinked = students.some(student => student.id == req.params.studentId);

        if (!isLinked) {
            return res.status(403).json({ error: 'Access denied. Student not linked to this parent.' });
        }

        // Get student profile
        const student = await userModel.findById(req.params.studentId);
        const points = await userModel.getPoints(req.params.studentId);

        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        res.json({
            student: {
                id: student.id,
                name: student.name,
                email: student.email,
                role: student.role,
                points: points,
                created_at: student.created_at
            }
        });
    } catch (error) {
        console.error('Get student profile error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Link a student to parent (for admin/parent setup)
router.post('/link-student', authenticateToken, requireParent, async (req, res) => {
    try {
        const { studentId, relationship = 'guardian' } = req.body;

        if (!studentId) {
            return res.status(400).json({ error: 'Student ID is required' });
        }

        const userModel = new User(req.db);

        // Verify student exists and is a student role
        const student = await userModel.findById(studentId);
        if (!student || student.role !== 'student') {
            return res.status(400).json({ error: 'Invalid student ID' });
        }

        // Link student to parent
        await userModel.linkStudentToParent(studentId, req.user.id, relationship);

        res.json({ message: 'Student linked successfully' });
    } catch (error) {
        console.error('Link student error:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Student is already linked to this parent' });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
