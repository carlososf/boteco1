import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                carvao: "#0B0D10",
                asfalto: "#1A1F26",
                azulejo: "#F4F0E8",
                placa: "#FFC400",
                pimenta: "#E03A2F",
                garrafa: "#1DB954",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
                serif: ["var(--font-playfair)", "serif"],
            },
            backgroundImage: {
                "textura-papel": "url('/bg-texture.png')",
            },
        },
    },
    plugins: [],
};
export default config;
