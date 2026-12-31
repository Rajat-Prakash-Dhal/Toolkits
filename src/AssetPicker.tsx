import {accepts} from './lib/workspace-core.mjs';
import {useState,useEffect} from 'react';import {listAssets,activeProject,type Asset} from './lib/workspace';import {bytes,err} from './lib/common';
let cached:Promise<Asset[]>|null=null;
window.addEventListener('ToolKits-assets',()=>{cached=null});
function currentAssets(){return cached??=(listAssets(activeProject()).catch(e=>{cached=null;throw e}))}
export function AssetPicker({accept,onChoose}:{accept?:string;onChoose:(a:Asset)=>void}){
 const [assets,A]=useState<Asset[]>([]),[error,E]=useState('');useEffect(()=>{const refresh=()=>currentAssets().then(A).catch(e=>E(err(e)));refresh();window.addEventListener('ToolKits-assets',refresh);return()=>window.removeEventListener('ToolKits-assets',refresh)},[]);
 const eligible=assets.filter(a=>accepts(a.name,a.type,accept));
 return <>{eligible.length>0&&<label className="field"><span>Use a compatible workspace file</span><select aria-label="Use a compatible workspace file" value="" onChange={e=>{const a=eligible.find(x=>x.id===e.target.value);if(a)onChoose(a)}}><option value="">Choose saved output…</option>{eligible.map(a=><option key={a.id} value={a.id}>{a.name} · {bytes(a.blob.size)}</option>)}</select></label>}{error&&<span role="status">{error}</span>}</>
}
