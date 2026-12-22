import {segment} from './image-engine.mjs';
self.onmessage=(e)=>{try{const {data,width,height,options}=e.data;const mask=segment(new Uint8ClampedArray(data),width,height,options);self.postMessage({mask}, {transfer:[mask.buffer]})}catch(e){self.postMessage({error:String(e)})}};
