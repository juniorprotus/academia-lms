import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    // Base styles for all buttons (layout, spacing, transition)
    const baseStyles = "inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200";

    // Variant specific styles mapping to your tailwind.config.js colors
    const variants = {
        primary: "bg-primary text-white hover:bg-opacity-90 focus:ring-primary shadow-sm",
        secondary: "bg-secondary text-white hover:bg-opacity-90 focus:ring-secondary shadow-sm",
        outline: "bg-transparent border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
        ghost: "bg-transparent text-dark hover:bg-gray-100 focus:ring-gray-500",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;