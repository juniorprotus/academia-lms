import React from 'react';
import Button from './Button';

const Hero = () => {
    return (
        <div className="bg-surface relative overflow-hidden border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-dark tracking-tight mb-6">
                        Unlock Your Potential with <span className="text-primary">Academia</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                        Access world-class education from top instructors. Learn at your own pace, earn certificates, and advance your career today.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button variant="primary" className="w-full sm:w-auto px-8 py-3 text-lg">
                            Explore Courses
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto px-8 py-3 text-lg">
                            Become a Mentor
                        </Button>
                    </div>

                    <div className="mt-12 flex items-center justify-center space-x-8 text-gray-400 text-sm font-medium">
                        <span>Trusted by 10,000+ Students</span>
                        <span>•</span>
                        <span>Lifetime Access</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;