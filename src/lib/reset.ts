import {ownCacheKey,ownStorageKey} from './reset-core.mjs';
const RESET='omnikit:reset-in-progress';
export const resetting=()=>Boolean((window as any).__omnikitResetting||localStorage.getItem(RESET));
async function pauseWorker(){const worker=navigator.serviceWorker?.controller;if(!worker)return;await new Promise<void>(resolve=>{const channel=new MessageChannel(),timer=setTimeout(resolve,800);channel.port1.onmessage=()=>{clearTimeout(timer);resolve()};worker.postMessage({type:'OMNIKIT_RESET'},[channel.port2])})}
export async function resetWebsite(){
 (window as any).__omnikitResetting=true;
 try{localStorage.setItem(RESET,JSON.stringify(Date.now()));await pauseWorker();
 if('serviceWorker' in navigator){const scope=new URL('./',document.baseURI).href;for(const reg of await navigator.serviceWorker.getRegistrations()){const worker=reg.active||reg.waiting||reg.installing;if(reg.scope===scope&&worker&&new URL(worker.scriptURL).pathname===new URL('sw.js',scope).pathname)await reg.unregister()}}
 await new Promise<void>((resolve,reject)=>{const request=indexedDB.deleteDatabase('omnikit-workspace');let timer:number|undefined;request.onsuccess=()=>{clearTimeout(timer);resolve()};request.onerror=()=>reject(request.error||Error('Could not delete local project files'));request.onblocked=()=>{timer=window.setTimeout(()=>reject(Error('Another tab still has OmniKit data open. Close other tabs and retry.')),3000)}});
 if('caches' in window)for(const key of await caches.keys())if(ownCacheKey(key))await caches.delete(key);
 for(const storage of [localStorage,sessionStorage])for(const k of Object.keys(storage))if(ownStorageKey(k)&&k!==RESET)storage.removeItem(k);
 localStorage.removeItem(RESET);sessionStorage.removeItem(RESET);
 }catch(e){localStorage.removeItem(RESET);(window as any).__omnikitResetting=false;throw e}
}
