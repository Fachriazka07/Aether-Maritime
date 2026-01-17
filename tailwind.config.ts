import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Primary & Neutral Colors
                primary: {
                    500: '#3b82f6',
                    600: '#2563eb',
                },
                brand: {
                    red: '#ef4444',
                    orange: '#f97316',
                    green: '#22c55e',
                    yellow: '#eab308',
                    blue: '#3b82f6',
                },
                neutral: {
                    50: '#fafafa',
                    100: '#f5f5f5',
                    200: '#e5e5e5',
                    300: '#d4d4d4',
                    400: '#a3a3a3',
                    500: '#737373',
                    600: '#525252',
                    700: '#404040',
                    800: '#262626',
                    900: '#171717',
                },
                // Accents for Services & Stats
                accent: {
                    rail: '#ef4444',
                    land: '#f97316',
                    sea: '#3b82f6',
                    warehousing: '#22c55e',
                    customs: '#eab308',
                }
            },
            fontFamily: {
                display: ['var(--font-outfit)', 'sans-serif'], // Font Outfit
                body: ['var(--font-inter)', 'sans-serif'],    // Font Inter
            },
            fontSize: {
                // Typography Scale
                hero: ['60px', { lineHeight: '1.2', fontWeight: '700' }],
                h1: ['48px', { lineHeight: '1.2', fontWeight: '700' }],
                h2: ['36px', { lineHeight: '1.3', fontWeight: '600' }],
                h3: ['24px', { lineHeight: '1.5', fontWeight: '600' }],
                h4: ['20px', { lineHeight: '1.5', fontWeight: '500' }],
                bodyLarge: ['18px', { lineHeight: '1.6' }],
                body: ['16px', { lineHeight: '1.5' }],
                small: ['14px', { lineHeight: '1.5' }],
                xs: ['12px', { lineHeight: '1.5' }],
            },
            spacing: {
                // Section Spacing
                'section-sm': '48px',
                'section-md': '64px',
                'section-lg': '96px',
                'section-xl': '128px',
            },
            borderRadius: {
                // Border Radius Scale
                sm: '8px',
                md: '12px',
                lg: '16px',
                xl: '24px',
            },
            boxShadow: {
                // Specialized Shadows
                primary: '0 4px 14px 0 rgba(59, 130, 246, 0.3)',
                red: '0 4px 14px 0 rgba(239, 68, 68, 0.3)',
                orange: '0 4px 14px 0 rgba(249, 115, 22, 0.3)',
                green: '0 4px 14px 0 rgba(34, 197, 94, 0.3)',
                yellow: '0 4px 14px 0 rgba(234, 179, 8, 0.3)',
            },
            height: {
                navbar: '80px', // Navbar Height
            }
        },
    },
    plugins: [],
}
export default config