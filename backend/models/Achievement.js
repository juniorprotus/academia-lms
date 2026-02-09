const { ObjectId } = require('mongodb');

class Achievement {
    constructor(db) {
        this.collection = db.collection('achievements');
        this.userAchievementsCollection = db.collection('user_achievements');
    }

    async getAll() {
        const achievements = await this.collection.find({})
            .sort({ pointsRequired: 1 })
            .toArray();

        return achievements.map(achievement => ({
            id: achievement._id.toString(),
            name: achievement.name,
            description: achievement.description,
            icon: achievement.icon,
            pointsRequired: achievement.pointsRequired
        }));
    }

    async getUserAchievements(userId) {
        const userAchievements = await this.userAchievementsCollection.aggregate([
            { $match: { userId: new ObjectId(userId) } },
            {
                $lookup: {
                    from: 'achievements',
                    localField: 'achievementId',
                    foreignField: '_id',
                    as: 'achievement'
                }
            },
            { $unwind: '$achievement' },
            {
                $project: {
                    id: { $toString: '$_id' },
                    achievementId: { $toString: '$achievementId' },
                    name: '$achievement.name',
                    description: '$achievement.description',
                    icon: '$achievement.icon',
                    earnedAt: '$earnedAt'
                }
            },
            { $sort: { earnedAt: -1 } }
        ]).toArray();

        return userAchievements;
    }

    async checkAndAwardAchievements(userId) {
        const userModel = require('./User');
        const user = new userModel(this.collection.db);
        const points = await user.getPoints(userId);

        // Get all achievements user doesn't have yet
        const existingAchievements = await this.userAchievementsCollection.find(
            { userId: new ObjectId(userId) },
            { projection: { achievementId: 1 } }
        ).toArray();

        const existingIds = existingAchievements.map(a => a.achievementId);

        // Check for new achievements
        const newAchievements = await this.collection.find({
            pointsRequired: { $lte: points },
            _id: { $nin: existingIds }
        }).toArray();

        // Award new achievements
        for (const achievement of newAchievements) {
            await this.userAchievementsCollection.insertOne({
                userId: new ObjectId(userId),
                achievementId: achievement._id,
                earnedAt: new Date()
            });
        }

        return newAchievements.map(achievement => ({
            id: achievement._id.toString(),
            name: achievement.name,
            description: achievement.description,
            icon: achievement.icon,
            pointsRequired: achievement.pointsRequired
        }));
    }
}

module.exports = Achievement;
