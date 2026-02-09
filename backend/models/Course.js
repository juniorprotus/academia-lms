const { ObjectId } = require('mongodb');

class Course {
    constructor(db) {
        this.collection = db.collection('courses');
        this.enrollmentsCollection = db.collection('enrollments');
    }

    async getAll() {
        const courses = await this.collection.aggregate([
            {
                $lookup: {
                    from: 'users',
                    localField: 'instructorId',
                    foreignField: '_id',
                    as: 'instructor'
                }
            },
            {
                $unwind: {
                    path: '$instructor',
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    id: { $toString: '$_id' },
                    title: 1,
                    description: 1,
                    instructorId: { $toString: '$instructorId' },
                    instructorName: '$instructor.name',
                    price: 1,
                    category: 1,
                    imageUrl: 1,
                    createdAt: 1
                }
            },
            { $sort: { createdAt: -1 } }
        ]).toArray();

        return courses;
    }

    async getById(id) {
        const course = await this.collection.aggregate([
            { $match: { _id: new ObjectId(id) } },
            {
                $lookup: {
                    from: 'users',
                    localField: 'instructorId',
                    foreignField: '_id',
                    as: 'instructor'
                }
            },
            {
                $unwind: {
                    path: '$instructor',
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    id: { $toString: '$_id' },
                    title: 1,
                    description: 1,
                    instructorId: { $toString: '$instructorId' },
                    instructorName: '$instructor.name',
                    price: 1,
                    category: 1,
                    imageUrl: 1,
                    createdAt: 1
                }
            }
        ]).next();

        return course;
    }

    async create(courseData) {
        const { title, description, instructorId, price, category, imageUrl } = courseData;
        const courseDoc = {
            title,
            description,
            instructorId: new ObjectId(instructorId),
            price,
            category,
            imageUrl,
            createdAt: new Date()
        };

        const result = await this.collection.insertOne(courseDoc);
        return { id: result.insertedId.toString(), ...courseData };
    }

    async enroll(userId, courseId) {
        // Check if already enrolled
        const existing = await this.enrollmentsCollection.findOne({
            userId: new ObjectId(userId),
            courseId: new ObjectId(courseId)
        });

        if (existing) {
            throw new Error('Already enrolled in this course');
        }

        await this.enrollmentsCollection.insertOne({
            userId: new ObjectId(userId),
            courseId: new ObjectId(courseId),
            progress: 0,
            enrolledAt: new Date()
        });

        // Award points for enrollment
        const userModel = require('./User');
        const user = new userModel(this.collection.db);
        await user.updatePoints(userId, 10); // 10 points for enrollment

        return { message: 'Enrolled successfully' };
    }

    async getUserCourses(userId) {
        const enrollments = await this.enrollmentsCollection.aggregate([
            { $match: { userId: new ObjectId(userId) } },
            {
                $lookup: {
                    from: 'courses',
                    localField: 'courseId',
                    foreignField: '_id',
                    as: 'course'
                }
            },
            { $unwind: '$course' },
            {
                $project: {
                    id: { $toString: '$course._id' },
                    title: '$course.title',
                    description: '$course.description',
                    instructorId: { $toString: '$course.instructorId' },
                    price: '$course.price',
                    category: '$course.category',
                    imageUrl: '$course.imageUrl',
                    progress: 1,
                    enrolledAt: 1
                }
            },
            { $sort: { enrolledAt: -1 } }
        ]).toArray();

        return enrollments;
    }

    async updateProgress(userId, courseId, progress) {
        await this.enrollmentsCollection.updateOne(
            {
                userId: new ObjectId(userId),
                courseId: new ObjectId(courseId)
            },
            { $set: { progress } }
        );

        // Award points for progress milestones
        if (progress === 100) {
            const userModel = require('./User');
            const user = new userModel(this.collection.db);
            await user.updatePoints(userId, 50); // 50 points for completion
        } else if (progress % 25 === 0) {
            const userModel = require('./User');
            const user = new userModel(this.collection.db);
            await user.updatePoints(userId, 5); // 5 points for every 25% progress
        }
    }
}

module.exports = Course;
