import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from './CourseCard';

const CourseGrid = () => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');


    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await fetch(`${API_URL}/api/courses`);

            const data = await response.json();

            if (response.ok) {
                setCourses(data.courses);
            } else {
                setError('Failed to load courses');
            }
        } catch (error) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading courses...</p>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <p className="text-red-600">{error}</p>
                        <button
                            onClick={fetchCourses}
                            className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-indigo-600"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-dark">Featured Courses</h2>
                        <p className="text-gray-500 mt-2">Hand-picked courses to get you started</p>
                    </div>
                    <Link to="/" className="text-primary font-medium hover:text-indigo-600 hidden sm:block">View all courses →</Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map((course) => (
                        <Link key={course.id} to={`/course/${course.id}`} className="block h-full">
                            <CourseCard
                                title={course.title}
                                instructor={course.instructor_name || 'Instructor'}
                                price={course.price}
                                rating={4.5} // Default rating since not in DB
                                category={course.category}
                                image={course.image_url}
                            />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CourseGrid;
