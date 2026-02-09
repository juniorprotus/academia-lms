import React from 'react';

const CourseCard = ({ title, instructor, price, rating, image, category, progress }) => {
    return (
        <div className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full">
            {/* Image Container */}
            <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                <img
                    src={image || "https://via.placeholder.com/400x300?text=Course+Thumbnail"}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                    {category}
                </span>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-dark mb-1 line-clamp-2 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-sm text-gray-500 mb-4">by {instructor}</p>

                <div className="mt-auto">
                    {progress !== undefined ? (
                        <div className="w-full">
                            <div className="flex justify-between text-xs mb-1 font-medium text-gray-500">
                                <span>{progress}% Complete</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-secondary h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm font-medium text-gray-600">
                                <span className="text-yellow-400 mr-1 text-lg">★</span>
                                {rating}
                            </div>
                            <span className="text-lg font-bold text-primary">${price}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CourseCard;