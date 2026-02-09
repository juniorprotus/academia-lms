import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from './Button';
import { useAuth } from './App';

const Navbar = ({ onLoginClick }) => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo Section */}
                    <Link to="/" className="flex items-center cursor-pointer">
                        <span className="text-2xl font-bold text-primary tracking-tight">Academia</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-sm font-medium text-dark hover:text-primary transition-colors">Home</Link>
                        <Link to="/" className="text-sm font-medium text-dark hover:text-primary transition-colors">Browse Courses</Link>
                        <Link to="#" className="text-sm font-medium text-dark hover:text-primary transition-colors">Mentors</Link>
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                <span className="text-sm text-gray-600">Welcome, {user.name}</span>
                                <Button variant="ghost" onClick={() => navigate('/dashboard')}>Dashboard</Button>
                                <Button variant="outline" onClick={logout}>Logout</Button>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" className="hidden sm:inline-flex" onClick={onLoginClick}>Log in</Button>
                                <Button variant="primary" onClick={onLoginClick}>Get Started</Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
