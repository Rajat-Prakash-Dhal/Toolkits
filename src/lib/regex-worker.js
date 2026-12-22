import { regexMatches } from './dev-core.mjs';
self.onmessage = ({data}) => {
  try { self.postMessage({matches:regexMatches(data.pattern,data.flags,data.input)}); }
  catch(e) { self.postMessage({error:e.message}); }
};
