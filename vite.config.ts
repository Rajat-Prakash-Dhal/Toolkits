import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],base:'./',resolve:{dedupe:['react','react-dom']},build:{manifest:true,target:'es2022',chunkSizeWarningLimit:1100},server:{host:'0.0.0.0'}});
