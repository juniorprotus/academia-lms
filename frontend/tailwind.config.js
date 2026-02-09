/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#4F46E5', // Indigo: Represents wisdom and authority
                secondary: '#10B981', // Emerald: Represents growth and success
                accent: '#F59E0B', // Amber: For highlights and attention
                surface: '#F9FAFB', // Cool Gray: Easy on the eyes for reading
                dark: '#1F2937', // Gray 800: High contrast text
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'], // Clean, modern readability
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.3s ease-out forwards',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}