import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Build optimizations
  build: {
    // Enable source maps for production debugging (optional, can disable for smaller builds)
    sourcemap: false,
    
    // Chunk size warnings threshold (500kb)
    chunkSizeWarningLimit: 500,
    
    // Rollup options for better code splitting
    rollupOptions: {
      output: {
        // Manual chunk splitting strategy
        manualChunks: {
          // Vendor chunk: React and core dependencies
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          
          // Firebase chunk: All Firebase services
          'firebase-vendor': [
            'firebase/app',
            'firebase/auth',
            'firebase/firestore'
          ],
          
          // Charts chunk: Chart libraries
          'charts-vendor': ['recharts'],
          
          // UI chunk: UI component libraries
          'ui-vendor': ['react-select']
        },
        
        // Naming pattern for chunks
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    },
    
    // Minification options
    minify: 'esbuild',
    
    // Target modern browsers for smaller builds
    target: 'esnext',
    
    // CSS code splitting
    cssCodeSplit: true,
    
    // Disable CSS minification for debugging (set to true for production)
    cssMinify: true,
    
    // Optimize dependencies
    commonjsOptions: {
      transformMixedEsModules: true
    }
  },
  
  // Dependency optimization
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'firebase/app',
      'firebase/auth',
      'firebase/firestore',
      'recharts'
    ],
    exclude: []
  },
  
  // Server configuration for development
  server: {
    port: 3000,
    open: true,
    cors: true
  },
  
  // Preview server configuration
  preview: {
    port: 4173,
    open: true
  }
})
