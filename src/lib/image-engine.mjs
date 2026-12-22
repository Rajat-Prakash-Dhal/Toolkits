export function distance(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])/441.673}
export function parseColor(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
export function borderColor(data,w,h){const r=[0,0,0];let n=0;const add=i=>{if(data[i+3]<128)return;for(let j=0;j<3;j++)r[j]+=data[i+j];n++};for(let x=0;x<w;x++){add(x*4);add(((h-1)*w+x)*4)}for(let y=1;y<h-1;y++){add(y*w*4);add((y*w+w-1)*4)}return r.map(x=>n?x/n:255)}
export function segment(data,w,h,{method='flood',color=[255,255,255],tolerance=.16,feather=.04,weights}={}){
 if(data.length!==w*h*4||w*h>16e6||w<1||h<1)throw Error('Invalid or oversized image');const n=w*h,mask=new Uint8ClampedArray(n);mask.fill(255);const d=i=>distance(data.subarray(i*4,i*4+3),color);
 if(method==='flood'){const visited=new Uint8Array(n),queue=new Int32Array(n);let head=0,tail=0;function add(i){if(visited[i])return;visited[i]=1;if(d(i)<=tolerance){queue[tail++]=i;mask[i]=0}}for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}while(head<tail){const i=queue[head++],x=i%w;if(x>0)add(i-1);if(x<w-1)add(i+1);if(i>=w)add(i-w);if(i<n-w)add(i+w)}}
 else if(method==='color'){for(let i=0;i<n;i++)mask[i]=255*Math.max(0,Math.min(1,(d(i)-tolerance)/Math.max(feather,.001)))}
 else if(method==='ai'){if(!Array.isArray(weights)||weights.length!==4||!weights.every(Number.isFinite))throw Error('Model not available');for(let i=0;i<n;i++){const x=i%w,y=Math.floor(i/w),dx=Math.min(x,w-1-x)/Math.max(1,w/2),dy=Math.min(y,h-1-y)/Math.max(1,h/2);const f=[1,d(i),1-Math.min(dx,dy),Math.min(dx,dy)];const p=1/(1+Math.exp(-f.reduce((s,v,j)=>s+v*weights[j],0)));mask[i]=255*Math.max(0,Math.min(1,(p-.5+tolerance)/Math.max(.03,feather*3)))}}
 else if(method!=='manual')throw Error('Unknown method');return mask;
}
export function resizeDimensions(w,h,targetW,targetH,mode){if(mode==='fit'){const s=Math.min(targetW/w,targetH/h);return [Math.round(w*s),Math.round(h*s)]}if(mode==='fill'){const s=Math.max(targetW/w,targetH/h);return [Math.round(w*s),Math.round(h*s)]}return [targetW,targetH]}
