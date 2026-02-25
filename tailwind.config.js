/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Inter', 'sans-serif'],
            },
            colors: {
                slate: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#334155',
                    800: '#1e293b',
                    900: '#0f172a',
                    950: '#020617',
                },
                brand: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                },
                accent: {
                    teal: '#0d9488',
                    emerald: '#059669',
                    amber: '#d97706',
                    rose: '#e11d48',
                }
            },
            boxShadow: {
                'card': '0 1px 3px 0 rgba(0,0,0,.04), 0 4px 16px 0 rgba(0,0,0,.06)',
                'card-hover': '0 4px 12px 0 rgba(0,0,0,.08), 0 16px 40px 0 rgba(0,0,0,.10)',
            },
        },
    },
    plugins: [],
}
