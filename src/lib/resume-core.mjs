export const templates=['ats-fresher','ats-professional','hand-fresher','hand-professional'];
export const makeEntry=()=>({title:'',subtitle:'',dates:'',location:'',body:'',links:[]});
export const blankResume=()=>({version:2,template:'ats-fresher',name:'Your Name',headline:'Information Technology Student',email:'email@example.com',phone:'',location:'',links:[],summary:'',skills:'',education:[makeEntry()],experience:[],projects:[makeEntry()],certifications:'',leadership:'',achievements:'',experienceEnabled:false,projectsEnabled:false,twoPages:false,density:'standard',photo:'',photoPosition:50,photoZoom:1,sidebar:'#343638'});
export function normalizeResume(x){
 if(!x||typeof x!=='object')throw Error('Invalid resume project');
 if(x.version!==2){if(!Array.isArray(x.sections))throw Error('Invalid resume project');const r=blankResume();r.name=String(x.name||'');r.headline=String(x.headline||'');const contacts=String(x.contact||'').split('|').map(v=>v.trim());r.email=contacts.shift()||'';for(const c of contacts){if(c.includes('.')&&!c.includes(' '))r.links.push({label:'Website',url:c});else if(/^\+?[0-9 ()-]+$/.test(c))r.phone=c;else r.location+= (r.location?', ':'')+c;}for(const s of x.sections){const id=String(s.id||'').toLowerCase();if(id==='summary'||id==='skills')r[id]=String(s.body||'');else if(['education','experience','projects'].includes(id))r[id]=[{...makeEntry(),body:String(s.body||'')}];else r.achievements+=(s.title||'')+'\n'+(s.body||'')+'\n'}r.experienceEnabled=r.experience.length>0;return r;}
 const r=blankResume();for(const k of Object.keys(r)){if(typeof r[k]==='string'&&typeof x[k]==='string')r[k]=x[k].slice(0,k==='photo'?800000:12000);if(typeof r[k]==='boolean')r[k]=x[k]===true;}
 if(!templates.includes(r.template))throw Error('Invalid resume template');
 const links=a=>Array.isArray(a)?a.slice(0,15).filter(l=>l&&typeof l.label==='string'&&typeof l.url==='string').map(l=>({label:l.label.slice(0,80),url:l.url.slice(0,2000)})):[];
 r.links=links(x.links);
 for(const k of ['education','experience','projects'])r[k]=Array.isArray(x[k])?x[k].slice(0,30).map(e=>({...Object.fromEntries(['title','subtitle','dates','location','body'].map(k=>[k,String(e?.[k]||'').slice(0,12000)])),links:links(e?.links)})):[];
 if(r.photo&&!/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(r.photo))r.photo='';
 if(!/^#[0-9a-f]{6}$/i.test(r.sidebar))r.sidebar='#343638';
 if(!['compact','standard','comfortable'].includes(r.density))r.density='standard';
 r.photoPosition=Math.min(100,Math.max(0,Number(x.photoPosition)||0));r.photoZoom=Math.min(3,Math.max(1,Number(x.photoZoom)||1));return r;
}
export function resumeSections(r){const professional=r.template.endsWith('professional');return professional?['experience',...(r.projectsEnabled?['projects']:[]),'education']:['education',...(r.experienceEnabled?['experience']:[]),'projects'];}
export function safeLink(url){try{if(/^\s*(javascript|data|file|vbscript):/i.test(url))return '';const u=new URL(url.includes('://')?url:'https://'+url);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
export function paginateBlocks(heights,capacity,maxPages){let pages=[[]],used=0;for(let i=0;i<heights.length;i++){const h=heights[i];if(!Number.isFinite(h)||h>capacity)return {pages,overflow:true};if(used+h>capacity&&pages.at(-1).length){pages.push([]);used=0}pages.at(-1).push(i);used+=h}return {pages,overflow:pages.length>maxPages};}
