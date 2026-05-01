/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5E6D3',
        brown: '#6B4F3A',
        green: '#6BA368',
      },
      fontFamily: {
        heading: ['Poppins', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 15px rgba(0, 0, 0, 0.08)',
        'soft-md': '0 6px 20px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}
