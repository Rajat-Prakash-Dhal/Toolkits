import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();(window as any).__omnikitInstallPrompt=e;window.dispatchEvent(new Event('omnikit-install-ready'))});
const root=createRoot(document.getElementById('root')!);
root.render(<React.StrictMode><App/></React.StrictMode>);
window.addEventListener('storage',e=>{if(e.key==='omnikit:reset-in-progress'&&e.newValue){(window as any).__omnikitResetting=true;root.render(<main><h1>OmniKit is being reset</h1><p>Close this tab and reopen the website after the reset completes.</p></main>)}});

if(import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load',()=>!(window as any).__omnikitResetting&&navigator.serviceWorker.register(new URL('./sw.js',document.baseURI)).catch(e=>window.dispatchEvent(new CustomEvent('omnikit-storage-error',{detail:'Offline support unavailable: '+String(e)}))));
