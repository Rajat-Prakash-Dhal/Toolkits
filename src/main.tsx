import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();(window as any).__ToolKitsInstallPrompt=e;window.dispatchEvent(new Event('ToolKits-install-ready'))});
const root=createRoot(document.getElementById('root')!);
root.render(<React.StrictMode><App/></React.StrictMode>);
window.addEventListener('storage',e=>{if(e.key==='ToolKits:reset-in-progress'&&e.newValue){(window as any).__ToolKitsResetting=true;root.render(<main><h1>ToolKits is being reset</h1><p>Close this tab and reopen the website after the reset completes.</p></main>)}});

if(import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load',()=>!(window as any).__ToolKitsResetting&&navigator.serviceWorker.register(new URL('./sw.js',document.baseURI)).catch(e=>window.dispatchEvent(new CustomEvent('ToolKits-storage-error',{detail:'Offline support unavailable: '+String(e)}))));
