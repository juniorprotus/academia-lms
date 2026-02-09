const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class User {
    constructor(db) {
        this.db = db;
    }

    async create(userData) {
        const { name, email, password, role = 'student' } = userData;
        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await this.db.execute(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, role]
        );

        return { id: result.insertId, name, email, role };
    }

    async findByEmail(email) {
        const [rows] = await this.db.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    async findById(id) {
        const [rows] = await this.db.execute('SELECT id, name, email, role FROM users WHERE id = ?', [id]);
        return rows[0];
    }

    async verifyPassword(password, hashedPassword) {
        return bcrypt.compare(password, hashedPassword);
    }

    generateToken(user) {
        return jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
    }

    async updatePoints(userId, points) {
        await this.db.execute(
            'UPDATE users SET points = points + ? WHERE id = ?',
            [points, userId]
        );
    }

    async getPoints(userId) {
        const [rows] = await this.db.execute('SELECT points FROM users WHERE id = ?', [userId]);
        return rows[0]?.points || 0;
    }

    async linkStudentToParent(studentId, parentId, relationship = 'guardian') {
        await this.db.execute(
            'INSERT INTO student_parents (student_id, parent_id, relationship) VALUES (?, ?, ?)',
            [studentId, parentId, relationship]
        );
    }

    async getParentStudents(parentId) {
        const [rows] = await this.db.execute(`
            SELECT u.id, u.name, u.email, sp.relationship
            FROM users u
            JOIN student_parents sp ON u.id = sp.student_id
            WHERE sp.parent_id = ?
        `, [parentId]);
        return rows;
    }

    async getStudentParents(studentId) {
        const [rows] = await this.db.execute(`
            SELECT u.id, u.name, u.email, sp.relationship
            FROM users u
            JOIN student_parents sp ON u.id = sp.parent_id
            WHERE sp.student_id = ?
        `, [studentId]);
        return rows;
    }
}

module.exports = User;
