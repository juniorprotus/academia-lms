import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Hero from './Hero';
import CourseGrid from './CourseGrid';
import Footer from './Footer';
import LoginModal from './LoginModal';
import Dashboard from './Dashboard';
import CourseDetails from './CourseDetails';

// Auth Context
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

function App() {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing token on app load
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
        // Verify token with backend
        fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/profile`, {

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            .then(res => res.json())
            .then(data => {
                if (data.user) {
                    setUser(data.user);
                } else {
                    localStorage.removeItem('token');
                }
            })
            .catch(() => {
                localStorage.removeItem('token');
            })
            .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = (userData, token) => {
        setUser(userData);
        localStorage.setItem('token', token);
        setIsLoginOpen(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading Academia...</p>
                </div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            <Router>
                <div className="min-h-screen flex flex-col bg-white">
                    <Navbar onLoginClick={() => setIsLoginOpen(true)} />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<><Hero /><CourseGrid /></>} />
                            <Route path="/course/:id" element={<CourseDetails />} />
                            <Route path="/dashboard" element={user?.role === 'parent' ? <ParentDashboard /> : <Dashboard />} />
                            <Route path="/parent-dashboard" element={<ParentDashboard />} />
                        </Routes>
                    </main>
                    <Footer />
                    <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
                </div>
            </Router>
        </AuthContext.Provider>
    );
}

export default App;
