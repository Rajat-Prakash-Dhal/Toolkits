import {storageKey,captureExport} from './workspace';
export function download(data: Blob | string | Uint8Array, name:string, type='text/plain') {
 const blob=data instanceof Blob?data:typeof data==='string'?new Blob([data],{type}):new Blob([new Uint8Array(data)],{type});
 captureExport(blob,name);const url=URL.createObjectURL(blob), a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
export function loadLocal<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(storageKey(key))||'null')??fallback;}catch{return fallback}}
export function saveLocal<T>(key:string,value:T){try{if((window as any).__ToolKitsResetting||localStorage.getItem('ToolKits:reset-in-progress'))return false;localStorage.setItem(storageKey(key),JSON.stringify(value));return true}catch{window.dispatchEvent(new CustomEvent('ToolKits-storage-error',{detail:'Browser storage is full or unavailable. Recent changes may not be saved.'}));return false}}
export const err=(e:unknown)=>e instanceof Error?e.message:String(e);
export const num=(v:string,label:string,min=-Infinity,max=Infinity)=>{const x=Number(v);if(!v.trim()||!Number.isFinite(x)||x<min||x>max)throw new Error(label+' is out of range.');return x};
export const ext=(file:File)=>file.name.replace(/\.[^.]*$/,'');
export const bytes=(n:number)=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB';
export function assertFile(file:File|undefined,max=50*1024*1024):File{if(!file)throw new Error('Choose a file first.');if(file.size>max)throw new Error('File is larger than '+bytes(max)+'.');return file}
export async function copyText(s:string){await navigator.clipboard.writeText(s)}
export function sleep(ms:number){return new Promise(resolve=>setTimeout(resolve,ms))}
export async function exampleFile(name:string,type:string){const response=await fetch(new URL('./examples/'+name,document.baseURI));if(!response.ok)throw new Error('Example unavailable offline until cached.');return new File([await response.arrayBuffer()],name,{type})}
