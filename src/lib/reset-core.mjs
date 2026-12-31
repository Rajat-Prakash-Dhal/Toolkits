export const ownStorageKey=k=>typeof k==='string'&&k.startsWith('ToolKits:');
export const ownCacheKey=k=>typeof k==='string'&&k.startsWith('ToolKits-');
export function canReset(value,ack){return value==='RESET'&&ack===true}
export function cacheRemoval(entries,shell,keep){const retained=new Set([...shell,...keep]);return entries.filter(e=>!retained.has(e))}
