const express = require('express');
const Achievement = require('../models/Achievement');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all achievements
router.get('/achievements', async (req, res) => {
    try {
        const achievementModel = new Achievement(req.db);
        const achievements = await achievementModel.getAll();
        res.json({ achievements });
    } catch (error) {
        console.error('Get achievements error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get user's achievements
router.get('/achievements/user', authenticateToken, async (req, res) => {
    try {
        const achievementModel = new Achievement(req.db);
        const achievements = await achievementModel.getUserAchievements(req.user.id);
        res.json({ achievements });
    } catch (error) {
        console.error('Get user achievements error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get user points
router.get('/points', authenticateToken, async (req, res) => {
    try {
        const userModel = new User(req.db);
        const points = await userModel.getPoints(req.user.id);
        res.json({ points });
    } catch (error) {
        console.error('Get points error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Check and award achievements
router.post('/achievements/check', authenticateToken, async (req, res) => {
    try {
        const achievementModel = new Achievement(req.db);
        const newAchievements = await achievementModel.checkAndAwardAchievements(req.user.id);
        res.json({ newAchievements });
    } catch (error) {
        console.error('Check achievements error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
    try {
        const [rows] = await req.db.execute(`
            SELECT id, name, points
            FROM users
            ORDER BY points DESC
            LIMIT 10
        `);
        res.json({ leaderboard: rows });
    } catch (error) {
        console.error('Get leaderboard error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
