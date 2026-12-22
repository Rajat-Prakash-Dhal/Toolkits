// One atomic, tool-scoped record keeps the active draft and its saved siblings together.
export function createLibrary(content,id,name='Draft 1'){
 return {active:id,drafts:[{id,name,content}]};
}
export function validLibrary(value){
 return !!value && Array.isArray(value.drafts) && value.drafts.length>0 && value.drafts.every(d=>d&&typeof d.id==='string'&&typeof d.name==='string'&&'content' in d)&&new Set(value.drafts.map(d=>d.id)).size===value.drafts.length&&value.drafts.some(d=>d.id===value.active);
}
export function draftAction(state,action){
 const active=state.drafts.find(d=>d.id===state.active);
 switch(action.type){
 case 'edit':return {...state,drafts:state.drafts.map(d=>d.id===state.active?{...d,content:action.content}:d)};
 case 'new':return {active:action.id,drafts:[...state.drafts,{id:action.id,name:action.name,content:action.content}]};
 case 'switch':return state.drafts.some(d=>d.id===action.id)?{...state,active:action.id}:state;
 case 'rename':return {...state,drafts:state.drafts.map(d=>d.id===active.id?{...d,name:action.name}:d)};
 case 'delete':{const drafts=state.drafts.filter(d=>d.id!==state.active);return drafts.length?{active:drafts[0].id,drafts}:state}
 default:return state;
 }
}
