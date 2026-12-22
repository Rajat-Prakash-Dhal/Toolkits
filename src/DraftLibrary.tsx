import {useState,useRef,useEffect,type SetStateAction} from 'react';
import {loadLocal,saveLocal} from './lib/common';
import {createLibrary,validLibrary,draftAction} from './lib/drafts-core.mjs';
import {Button,Notice} from './components';
type Draft<T>={id:string;name:string;content:T};
type Library<T>={active:string;drafts:Draft<T>[]};
export function useDraftLibrary<T>(key:string,initial:()=>T,blank:(current:T)=>T){
 const [state,setState]=useState<Library<T>>(()=>{const existing=loadLocal<Library<T>|null>(key,null);return validLibrary(existing)?existing!:createLibrary(initial(),crypto.randomUUID())});
 const current=useRef(state),epoch=useRef(0),[error,E]=useState('');
 useEffect(()=>{if(!saveLocal(key,current.current))E('Draft storage unavailable. Export your work before closing.')},[key]);
 function apply(action:any){const next=draftAction(current.current,action) as Library<T>;if(!saveLocal(key,next)){E('Could not save this change. Free browser storage or export a draft first.');return false}if(action.type!=='edit'&&action.type!=='rename'||action.clear)epoch.current++;current.current=next;setState(next);E('');return true}
 const value=state.drafts.find(d=>d.id===state.active)!.content;
 function setValue(next:SetStateAction<T>){const old=current.current.drafts.find(d=>d.id===current.current.active)!.content;return apply({type:'edit',content:typeof next==='function'?(next as (v:T)=>T)(old):next})}
 return {state,value,setValue,error,activeNow:()=>current.current.active+':'+epoch.current,clear:()=>apply({type:'edit',content:blank(value),clear:true}),add:()=>apply({type:'new',id:crypto.randomUUID(),name:'Draft '+(state.drafts.length+1),content:blank(value)}),switchTo:(id:string)=>apply({type:'switch',id}),rename:(name:string)=>apply({type:'rename',name}),remove:()=>apply({type:'delete'})};
}
export function DraftControls<T>({library:l,noun,onChangeDraft,clear=true,disabled=false}:{library:ReturnType<typeof useDraftLibrary<T>>;noun:string;onChangeDraft?:()=>void;clear?:boolean;disabled?:boolean}){
 const name=l.state.drafts.find(d=>d.id===l.state.active)!.name;
 const changed=(ok:boolean)=>{if(ok)onChangeDraft?.()};
 return <div className="draft-controls no-print"><div className="draft-actions"><label className="draft-picker"><span>Saved {noun}s</span><select disabled={disabled} aria-label={'Saved '+noun+'s'} value={l.state.active} onChange={e=>changed(l.switchTo(e.target.value))}>{l.state.drafts.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label><Button disabled={disabled||l.state.drafts.length>=50} onClick={()=>changed(l.add())}>New {noun}</Button>{clear&&<Button disabled={disabled} onClick={()=>{if(confirm('Clear the current '+noun+'? Other saved drafts will remain.'))changed(l.clear())}}>Clear {noun}</Button>}<Button disabled={disabled} onClick={()=>{const next=prompt('Rename '+noun,name)?.trim().slice(0,80);if(next)l.rename(next)}}>Rename</Button><Button disabled={disabled||l.state.drafts.length<=1} onClick={()=>{if(confirm('Delete only "'+name+'"?'))changed(l.remove())}}>Delete draft</Button></div><Notice error message={l.error}/></div>
}
