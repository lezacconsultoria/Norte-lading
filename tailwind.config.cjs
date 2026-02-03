/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./**/*.{js,ts,jsx,tsx}"
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#0f172a", // Deep Navy
                "secondary": "#d97706", // Amber
                "slate-custom": "#475569", // Slate grey
                "whatsapp": "#25D366", // Official WhatsApp Green
                "background-light": "#f8fafc",
                "background-dark": "#0f172a",
            },
            fontFamily: {
                "sans": ["Manrope", "sans-serif"],
                "display": ["Manrope", "sans-serif"],
                "body": ["Manrope", "sans-serif"]
            },
            borderRadius: {
                "xl": "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem"
            },
            animation: {
                scroll: 'scroll 40s linear infinite',
                'spin-slow': 'spin 3s linear infinite',
                'bounce-slight': 'bounce-slight 2s infinite',
            },
            keyframes: {
                scroll: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(calc(-200px * 13))' },
                },
                'bounce-slight': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-5px)' },
                }
            }
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries'),
    ],
}
