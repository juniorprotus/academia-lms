class Achievement {
    constructor(db) {
        this.db = db;
    }

    async getAll() {
        const [rows] = await this.db.execute('SELECT * FROM achievements ORDER BY points_required ASC');
        return rows;
    }

    async getUserAchievements(userId) {
        const [rows] = await this.db.execute(`
            SELECT ua.*, a.name, a.description, a.icon
            FROM user_achievements ua
            JOIN achievements a ON ua.achievement_id = a.id
            WHERE ua.user_id = ?
            ORDER BY ua.earned_at DESC
        `, [userId]);
        return rows;
    }

    async checkAndAwardAchievements(userId) {
        const userModel = require('./User');
        const user = new userModel(this.db);
        const points = await user.getPoints(userId);

        // Get all achievements user doesn't have yet
        const [existingAchievements] = await this.db.execute(
            'SELECT achievement_id FROM user_achievements WHERE user_id = ?',
            [userId]
        );
        const existingIds = existingAchievements.map(a => a.achievement_id);

        // Check for new achievements
        const [achievements] = await this.db.execute(
            'SELECT * FROM achievements WHERE points_required <= ? AND id NOT IN (?)',
            [points, existingIds.length > 0 ? existingIds : [0]]
        );

        // Award new achievements
        for (const achievement of achievements) {
            await this.db.execute(
                'INSERT INTO user_achievements (user_id, achievement_id) VALUES (?, ?)',
                [userId, achievement.id]
            );
        }

        return achievements;
    }
}

module.exports = Achievement;
