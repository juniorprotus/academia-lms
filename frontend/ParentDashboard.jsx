import React, { useState, useEffect } from 'react';
import { useAuth } from './App';
import Button from './Button';

const ParentDashboard = () => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const { user, token } = useAuth();
    const [students, setStudents] = useState([]);

    const [selectedStudent, setSelectedStudent] = useState(null);
    const [studentCourses, setStudentCourses] = useState([]);
    const [studentAchievements, setStudentAchievements] = useState([]);
    const [studentProfile, setStudentProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await fetch(`${API_URL}/api/parents/students`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setStudents(data.students);
            } else {
                setError('Failed to fetch students');
            }
        } catch (error) {
            setError('Network error');
        } finally {
            setLoading(false);
        }
    };

    const fetchStudentData = async (studentId) => {
        setLoading(true);
        try {
            // Fetch courses
            const coursesResponse = await fetch(`${API_URL}/api/parents/students/${studentId}/courses`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            // Fetch achievements
            const achievementsResponse = await fetch(`${API_URL}/api/parents/students/${studentId}/achievements`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            // Fetch profile
            const profileResponse = await fetch(`${API_URL}/api/parents/students/${studentId}/profile`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (coursesResponse.ok) {
                const coursesData = await coursesResponse.json();
                setStudentCourses(coursesData.courses);
            }

            if (achievementsResponse.ok) {
                const achievementsData = await achievementsResponse.json();
                setStudentAchievements(achievementsData.achievements);
            }

            if (profileResponse.ok) {
                const profileData = await profileResponse.json();
                setStudentProfile(profileData.student);
            }
        } catch (error) {
            setError('Failed to fetch student data');
        } finally {
            setLoading(false);
        }
    };

    const handleStudentSelect = (student) => {
        setSelectedStudent(student);
        fetchStudentData(student.id);
    };

    if (loading && !selectedStudent) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Parent Dashboard</h1>
                            <p className="text-gray-600">Welcome back, {user.name}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">Role: Parent/Guardian</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                        {error}
                    </div>
                )}

                {/* Students List */}
                <div className="bg-white rounded-lg shadow-sm border mb-8">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Your Students</h2>
                    </div>
                    <div className="p-6">
                        {students.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">
                                No students linked to your account yet.
                                <br />
                                Contact your school administrator to link student accounts.
                            </p>
                        ) : (
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {students.map((student) => (
                                    <div
                                        key={student.id}
                                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                            selectedStudent?.id === student.id
                                                ? 'border-primary bg-primary bg-opacity-5'
                                                : 'border-gray-200 hover:border-primary'
                                        }`}
                                        onClick={() => handleStudentSelect(student)}
                                    >
                                        <h3 className="font-semibold text-gray-900">{student.name}</h3>
                                        <p className="text-sm text-gray-600">{student.email}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Relationship: {student.relationship}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Student Details */}
                {selectedStudent && (
                    <div className="space-y-8">
                        {/* Student Profile */}
                        {studentProfile && (
                            <div className="bg-white rounded-lg shadow-sm border">
                                <div className="px-6 py-4 border-b border-gray-200">
                                    <h2 className="text-lg font-semibold text-gray-900">
                                        {selectedStudent.name}'s Profile
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">Name</h3>
                                            <p className="mt-1 text-sm text-gray-900">{studentProfile.name}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">Email</h3>
                                            <p className="mt-1 text-sm text-gray-900">{studentProfile.email}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-500">Points</h3>
                                            <p className="mt-1 text-sm text-gray-900">{studentProfile.points}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Enrolled Courses */}
                        <div className="bg-white rounded-lg shadow-sm border">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    {selectedStudent.name}'s Courses
                                </h2>
                            </div>
                            <div className="p-6">
                                {studentCourses.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">
                                        No courses enrolled yet.
                                    </p>
                                ) : (
                                    <div className="space-y-4">
                                        {studentCourses.map((course) => (
                                            <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <h3 className="font-semibold text-gray-900">{course.title}</h3>
                                                        <p className="text-sm text-gray-600 mt-1">{course.description}</p>
                                                        <p className="text-xs text-gray-500 mt-2">
                                                            Instructor: {course.instructor_name}
                                                        </p>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-sm font-medium text-gray-900">
                                                            Progress: {course.progress}%
                                                        </div>
                                                        <div className="w-24 bg-gray-200 rounded-full h-2 mt-2">
                                                            <div
                                                                className="bg-primary h-2 rounded-full"
                                                                style={{ width: `${course.progress}%` }}
                                                            ></div>
                                                        </div>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Enrolled: {new Date(course.enrolled_at).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className="bg-white rounded-lg shadow-sm border">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    {selectedStudent.name}'s Achievements
                                </h2>
                            </div>
                            <div className="p-6">
                                {studentAchievements.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">
                                        No achievements earned yet.
                                    </p>
                                ) : (
                                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                        {studentAchievements.map((achievement) => (
                                            <div key={achievement.id} className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="text-2xl">{achievement.icon}</div>
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900">{achievement.name}</h3>
                                                        <p className="text-sm text-gray-600">{achievement.description}</p>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Earned: {new Date(achievement.earned_at).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ParentDashboard;
