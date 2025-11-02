import { defineConfig } from 'vite';
import dotenv from 'dotenv';
import path from 'path';
import react from '@vitejs/plugin-react'

// Load your custom environment file
dotenv.config({ path: path.resolve(__dirname, 'config.env') });

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': process.env, // Make environment variables available in your app
  },
})
