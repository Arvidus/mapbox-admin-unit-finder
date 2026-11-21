import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    build: {
        // mapbox-gl alone is ~1.9 MB minified; it is split into its own chunk.
        chunkSizeWarningLimit: 2000,
    },
    server: {
        port: 3000,
    },
});
