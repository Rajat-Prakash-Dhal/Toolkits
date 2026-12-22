export const WIDTH=1200, HEIGHT=720;
export function newBoard(name,id){return {id,name,strokes:[],updated:Date.now()}}
export function replaceBoard(boards,id,patch){return boards.map(b=>b.id===id?{...b,...patch,updated:Date.now()}:b)}
export function fitTransform(width,height,zoom=1,pan={x:0,y:0}){const scale=Math.max(.0001,Math.min(width/WIDTH,height/HEIGHT))*zoom;return {scale,x:(width-WIDTH*scale)/2+pan.x,y:(height-HEIGHT*scale)/2+pan.y}}
export function boardPoint(x,y,t){return [Math.round((x-t.x)/t.scale),Math.round((y-t.y)/t.scale)]}
export function validPoint(p){return p[0]>=0&&p[0]<=WIDTH&&p[1]>=0&&p[1]<=HEIGHT}
export function paintStroke(ctx,s){if(!s.points.length)return;ctx.lineWidth=s.width;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=s.mode==='erase'?'#ffffff':s.color;ctx.fillStyle=ctx.strokeStyle;const [x,y]=s.points[0];ctx.beginPath();if(s.points.length===1){ctx.arc(x,y,s.width/2,0,Math.PI*2);ctx.fill();return}ctx.moveTo(x,y);for(const p of s.points.slice(1))ctx.lineTo(p[0],p[1]);ctx.stroke()}
