const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { ObjectId } = require('mongodb');

class User {
    constructor(db) {
        this.collection = db.collection('users');
        this.studentParentsCollection = db.collection('student_parents');
    }

    async create(userData) {
        const { name, email, password, role = 'student' } = userData;
        const hashedPassword = await bcrypt.hash(password, 10);

        const userDoc = {
            name,
            email,
            password: hashedPassword,
            role,
            points: 0,
            createdAt: new Date()
        };

        const result = await this.collection.insertOne(userDoc);
        return { id: result.insertedId.toString(), name, email, role };
    }

    async findByEmail(email) {
        const user = await this.collection.findOne({ email });
        if (user) {
            user.id = user._id.toString();
        }
        return user;
    }

    async findById(id) {
        const user = await this.collection.findOne(
            { _id: new ObjectId(id) },
            { projection: { password: 0 } }
        );
        if (user) {
            user.id = user._id.toString();
        }
        return user;
    }

    async verifyPassword(password, hashedPassword) {
        return bcrypt.compare(password, hashedPassword);
    }

    generateToken(user) {
        return jwt.sign(
            { id: user.id || user._id.toString(), email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
    }

    async updatePoints(userId, points) {
        await this.collection.updateOne(
            { _id: new ObjectId(userId) },
            { $inc: { points: points } }
        );
    }

    async getPoints(userId) {
        const user = await this.collection.findOne(
            { _id: new ObjectId(userId) },
            { projection: { points: 1 } }
        );
        return user?.points || 0;
    }

    async linkStudentToParent(studentId, parentId, relationship = 'guardian') {
        await this.studentParentsCollection.insertOne({
            studentId: new ObjectId(studentId),
            parentId: new ObjectId(parentId),
            relationship,
            createdAt: new Date()
        });
    }

    async getParentStudents(parentId) {
        const students = await this.studentParentsCollection.aggregate([
            { $match: { parentId: new ObjectId(parentId) } },
            {
                $lookup: {
                    from: 'users',
                    localField: 'studentId',
                    foreignField: '_id',
                    as: 'student'
                }
            },
            { $unwind: '$student' },
            {
                $project: {
                    id: { $toString: '$student._id' },
                    name: '$student.name',
                    email: '$student.email',
                    relationship: 1
                }
            }
        ]).toArray();

        return students;
    }

    async getStudentParents(studentId) {
        const parents = await this.studentParentsCollection.aggregate([
            { $match: { studentId: new ObjectId(studentId) } },
            {
                $lookup: {
                    from: 'users',
                    localField: 'parentId',
                    foreignField: '_id',
                    as: 'parent'
                }
            },
            { $unwind: '$parent' },
            {
                $project: {
                    id: { $toString: '$parent._id' },
                    name: '$parent.name',
                    email: '$parent.email',
                    relationship: 1
                }
            }
        ]).toArray();

        return parents;
    }
}

module.exports = User;
