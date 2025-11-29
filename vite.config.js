import { defineConfig } from "vite";
import symfonyPlugin from "vite-plugin-symfony";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
    plugins: [symfonyPlugin(), vue()],
    build: {
        rollupOptions: {
            input: {
                vue: "./assets/app.js",
            },
        },
    },
    server: {
        host: "0.0.0.0",
        port: 5173,
        strictPort: true,
        cors: true,
        origin: "https://symfony-vue.ddev.site:5173",
    },
});
