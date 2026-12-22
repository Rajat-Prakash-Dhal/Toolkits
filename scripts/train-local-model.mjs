// Original synthetic training data and weights. No third-party model or images.
import fs from 'node:fs';let seed=53124;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const training=[];for(let i=0;i<24000;i++){const y=i%2;const distance=y?0.11+rand()*.89:rand()*.24;const edge=y?rand()*.8:rand();const central=y?0.2+rand()*.8:rand();training.push([[1,distance,edge,central],y])}
let w=[0,0,0,0];for(let epoch=0;epoch<120;epoch++){const g=[0,0,0,0];for(const [x,y] of training){const p=1/(1+Math.exp(-x.reduce((s,v,i)=>s+v*w[i],0)));for(let j=0;j<4;j++)g[j]+=(p-y)*x[j]}for(let j=0;j<4;j++)w[j]-=g[j]/training.length*1.2}
const model={id:'edge-segmentation-v1',kind:'logistic-regression',license:'MIT',weights:w,training:'Original synthetic RGB distance, edge distance, center prior; not a semantic subject model'};
fs.writeFileSync('public/models/edge-segmentation-v1.json',JSON.stringify(model));
let correct=0;for(let i=0;i<2000;i++){const y=i%2;const x=[1,y?.11+rand()*.89:rand()*.24,y?rand()*.8:rand(),y?.2+rand()*.8:rand()];correct+=+(Number(x.reduce((s,v,j)=>s+v*w[j],0)>0)===y)}console.log('Synthetic held-out accuracy:',correct/2000);
