import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#101E2D", gold: "#C49A50", ivory: "#F5F0E7", charcoal: "#252321" }, fontFamily: { body: ["Aarti Iowan Old Style"], display: ["Aarti Iowan Old Style"], editorial: ["Aarti Iowan Old Style"] } }, }, plugins: [] };
export default config;
