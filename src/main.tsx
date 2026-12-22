import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();(window as any).__omnikitInstallPrompt=e;window.dispatchEvent(new Event('omnikit-install-ready'))});
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
if(import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register(new URL('./sw.js',location.href)).catch(e=>window.dispatchEvent(new CustomEvent('omnikit-storage-error',{detail:'Offline support unavailable: '+String(e)}))));
