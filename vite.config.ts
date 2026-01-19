
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // The third parameter '' allows loading all env variables, not just those prefixed with VITE_
  const env = loadEnv(mode, process.cwd(), '');
  
  // Prioritize VITE_ prefix for best practice, but fallback to API_KEY
  const apiKey = env.VITE_GEMINI_API_KEY || env.API_KEY || '';
  
  return {
    plugins: [react()],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      sourcemap: false,
    },
    // This allows process.env.API_KEY to work in the browser by replacing the string at build time.
    define: {
      'process.env.API_KEY': JSON.stringify(apiKey)
    }
  };
});
