/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#788475",
                primaryDark: "#6b756a",
                secondary: "#a0ac9e",
                background: "#f3f4f2",
                card: "#ffffff",
                muted: "#d8ddd6",
                text: "#2f3a2f",
            },

            backgroundImage: {
                hero: "linear-gradient(to right, #788475, #a0ac9e)",
                soft: "linear-gradient(to right, #f3f4f2, #d8ddd6)",
            },
        },
    },
    plugins: [],
};