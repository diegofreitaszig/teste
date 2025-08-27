import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteTsconfigPaths from 'vite-tsconfig-paths';
import svgr from "vite-plugin-svgr";

export default defineConfig({
    base: '', // ou '/' se você estiver publicando em raiz
    plugins: [
        svgr({
            include: '**/*.svg?react',
            exportAsDefault: false,
        }),
        react(),
        viteTsconfigPaths(),
    ],
    server: {
        open: true,
        port: 3000
    },
    css: {
        preprocessorOptions: {
            less: {
                javascriptEnabled: true,
            },
        },
    },
});
