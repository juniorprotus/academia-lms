import React, { useState, useEffect } from 'react';
import CourseCard from './CourseCard';
import { useAuth } from './App';

const Dashboard = () => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const [enrolledCourses, setEnrolledCourses] = useState([]);

    const [stats, setStats] = useState({ enrolled: 0, inProgress: 0, completed: 0 });
    const [points, setPoints] = useState(0);
    const [achievements, setAchievements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            fetchDashboardData();
        }
    }, [user]);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('token');

            // Fetch enrolled courses
            const coursesResponse = await fetch(`${API_URL}/api/courses/user/enrolled`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            // Fetch user points
            const pointsResponse = await fetch(`${API_URL}/api/gamification/points`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            // Fetch user achievements
            const achievementsResponse = await fetch(`${API_URL}/api/gamification/achievements/user`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (coursesResponse.ok) {
                const coursesData = await coursesResponse.json();
                setEnrolledCourses(coursesData.courses);
                setStats({
                    enrolled: coursesData.courses.length,
                    inProgress: coursesData.courses.filter(c => c.progress < 100).length,
                    completed: coursesData.courses.filter(c => c.progress === 100).length
                });
            }

            if (pointsResponse.ok) {
                const pointsData = await pointsResponse.json();
                setPoints(pointsData.points);
            }

            if (achievementsResponse.ok) {
                const achievementsData = await achievementsResponse.json();
                setAchievements(achievementsData.achievements);
            }

        } catch (error) {
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-surface min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-surface min-h-screen flex items-center justify-center">
                <p className="text-red-600">{error}</p>
            </div>
        );
    }

    return (
        <div className="bg-surface min-h-screen pb-12">
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <h1 className="text-3xl font-bold text-dark">My Dashboard</h1>
                    <p className="text-gray-500 mt-2">Welcome back, {user?.name}! Keep learning and earning points.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="text-gray-500 text-sm font-medium uppercase tracking-wide">Courses Enrolled</div>
                        <div className="mt-2 text-3xl font-bold text-dark">{stats.enrolled}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="text-gray-500 text-sm font-medium uppercase tracking-wide">In Progress</div>
                        <div className="mt-2 text-3xl font-bold text-primary">{stats.inProgress}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="text-gray-500 text-sm font-medium uppercase tracking-wide">Completed</div>
                        <div className="mt-2 text-3xl font-bold text-secondary">{stats.completed}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="text-gray-500 text-sm font-medium uppercase tracking-wide">Points Earned</div>
                        <div className="mt-2 text-3xl font-bold text-yellow-500">{points} ⭐</div>
                    </div>
                </div>

                {/* Achievements Section */}
                {achievements.length > 0 && (
                    <div className="mb-10">
                        <h2 className="text-xl font-bold text-dark mb-6">Your Achievements</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {achievements.map(achievement => (
                                <div key={achievement.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
                                    <div className="text-3xl mb-2">{achievement.icon}</div>
                                    <h3 className="font-semibold text-dark">{achievement.name}</h3>
                                    <p className="text-sm text-gray-600">{achievement.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <h2 className="text-xl font-bold text-dark mb-6">Continue Learning</h2>
                {enrolledCourses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {enrolledCourses.map(course => (
                            <CourseCard
                                key={course.id}
                                title={course.title}
                                instructor={course.instructor_name || 'Instructor'}
                                image={course.image_url}
                                category={course.category}
                                progress={course.progress}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
                        <a href="/" className="text-primary font-medium hover:underline">Browse courses →</a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
