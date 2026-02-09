import React from 'react';
import Button from './Button';

const CourseDetails = () => {
    return (
        <div className="bg-surface min-h-screen pb-12">
            {/* Header Section */}
            <div className="bg-dark text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="flex items-center space-x-2 text-sm text-gray-400 mb-4">
                            <span>Development</span>
                            <span>&gt;</span>
                            <span>Web Development</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-4">Complete Web Development Bootcamp 2024</h1>
                        <p className="text-lg text-gray-300 mb-6">Become a full-stack web developer with just one course. HTML, CSS, Javascript, Node, React, MongoDB and more!</p>

                        <div className="flex items-center space-x-4 text-sm">
                            <span className="bg-accent text-white px-2 py-1 rounded font-bold text-xs">Bestseller</span>
                            <span className="text-yellow-400 font-bold">4.8 ★★★★★</span>
                            <span className="text-gray-300">(12,453 ratings)</span>
                            <span className="text-gray-300">54,000 students</span>
                        </div>

                        <div className="mt-6 text-sm text-gray-300">
                            Created by <span className="text-primary underline cursor-pointer">Sarah Johnson</span> • Last updated 11/2024
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* What you'll learn */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <h2 className="text-xl font-bold text-dark mb-4">What you'll learn</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {['Build 16 web development projects', 'Master backend development with Node', 'Build full-stack React apps', 'Learn the latest frameworks'].map((item, i) => (
                                    <div key={i} className="flex items-start">
                                        <span className="text-secondary mr-2">✓</span>
                                        <span className="text-sm text-gray-600">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Course Content */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <h2 className="text-xl font-bold text-dark mb-4">Course Content</h2>
                            <div className="space-y-2">
                                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors">
                                    <span className="font-medium text-dark">1. Introduction to Web Development</span>
                                    <span className="text-sm text-gray-500">3 lectures • 15m</span>
                                </div>
                                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors">
                                    <span className="font-medium text-dark">2. HTML 5 - The Essentials</span>
                                    <span className="text-sm text-gray-500">12 lectures • 1h 20m</span>
                                </div>
                                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors">
                                    <span className="font-medium text-dark">3. CSS 3 - Styling the Web</span>
                                    <span className="text-sm text-gray-500">18 lectures • 2h 10m</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-lg sticky top-24">
                            <div className="mb-6">
                                <span className="text-3xl font-bold text-dark">$89.99</span>
                                <span className="text-gray-500 line-through ml-3">$199.99</span>
                                <span className="text-secondary font-medium ml-2">55% off</span>
                            </div>
                            <div className="space-y-3 mb-6">
                                <Button variant="primary" className="w-full py-3 text-lg">Add to Cart</Button>
                                <Button variant="outline" className="w-full py-3">Buy Now</Button>
                            </div>
                            <div className="space-y-3 text-sm text-gray-600">
                                <p className="font-bold text-dark">This course includes:</p>
                                <div className="flex items-center"><span className="w-6">🎥</span> 65 hours on-demand video</div>
                                <div className="flex items-center"><span className="w-6">📄</span> 85 articles</div>
                                <div className="flex items-center"><span className="w-6">♾️</span> Full lifetime access</div>
                                <div className="flex items-center"><span className="w-6">📱</span> Access on mobile and TV</div>
                                <div className="flex items-center"><span className="w-6">🏆</span> Certificate of completion</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;