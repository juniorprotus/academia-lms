class Course {
    constructor(db) {
        this.db = db;
    }

    async getAll() {
        const [rows] = await this.db.execute(`
            SELECT c.*, u.name as instructor_name
            FROM courses c
            LEFT JOIN users u ON c.instructor_id = u.id
            ORDER BY c.created_at DESC
        `);
        return rows;
    }

    async getById(id) {
        const [rows] = await this.db.execute(`
            SELECT c.*, u.name as instructor_name
            FROM courses c
            LEFT JOIN users u ON c.instructor_id = u.id
            WHERE c.id = ?
        `, [id]);
        return rows[0];
    }

    async create(courseData) {
        const { title, description, instructor_id, price, category, image_url } = courseData;
        const [result] = await this.db.execute(
            'INSERT INTO courses (title, description, instructor_id, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description, instructor_id, price, category, image_url]
        );
        return { id: result.insertId, ...courseData };
    }

    async enroll(userId, courseId) {
        // Check if already enrolled
        const [existing] = await this.db.execute(
            'SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?',
            [userId, courseId]
        );

        if (existing.length > 0) {
            throw new Error('Already enrolled in this course');
        }

        await this.db.execute(
            'INSERT INTO enrollments (user_id, course_id, enrolled_at) VALUES (?, ?, NOW())',
            [userId, courseId]
        );

        // Award points for enrollment
        const userModel = require('./User');
        const user = new userModel(this.db);
        await user.updatePoints(userId, 10); // 10 points for enrollment

        return { message: 'Enrolled successfully' };
    }

    async getUserCourses(userId) {
        const [rows] = await this.db.execute(`
            SELECT c.*, e.progress, e.enrolled_at
            FROM courses c
            JOIN enrollments e ON c.id = e.course_id
            WHERE e.user_id = ?
            ORDER BY e.enrolled_at DESC
        `, [userId]);
        return rows;
    }

    async updateProgress(userId, courseId, progress) {
        await this.db.execute(
            'UPDATE enrollments SET progress = ? WHERE user_id = ? AND course_id = ?',
            [progress, userId, courseId]
        );

        // Award points for progress milestones
        if (progress === 100) {
            const userModel = require('./User');
            const user = new userModel(this.db);
            await user.updatePoints(userId, 50); // 50 points for completion
        } else if (progress % 25 === 0) {
            const userModel = require('./User');
            const user = new userModel(this.db);
            await user.updatePoints(userId, 5); // 5 points for every 25% progress
        }
    }
}

module.exports = Course;
