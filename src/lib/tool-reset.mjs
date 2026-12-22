const own=new Set(['resume','whiteboard','notes','timer','test-case','bug-report','incident-report','test-data','typing-test','local-models']);
const view=new Set(['tasks','flashcards']);
const fileCategories=new Set(['image','pdf','audio','video','files']);
export function resetPolicy(tool){
 if(own.has(tool.id)||['diagram','documents'].includes(tool.category))return 'built-in';
 if(view.has(tool.id))return 'view';
 if(fileCategories.has(tool.category)&&tool.id!=='srt-shift'||['encrypt','checksum','har-analyzer'].includes(tool.id))return 'files';
 if(tool.category==='device')return 'device';
 return 'default';
}
export const resetLabels={view:'Reset view',files:'Clear files & reset',device:'Reset test',default:'Reset tool'};
