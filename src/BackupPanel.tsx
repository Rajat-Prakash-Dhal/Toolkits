import {useState,useRef} from 'react';
import {Button,Panel,Notice,useJob} from './components';
import {backup,restore} from './lib/workspace';
import {summarizeBackup,canRestoreBackup,BACKUP_MAX_BYTES} from './lib/workspace-core.mjs';
import {bytes,err} from './lib/common';

export async function exportWorkspaceBackup(){
 const json=await backup(),blob=new Blob([json],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download='ToolKits-workspace.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 return 'Backup saved to your downloads.';
}

type Summary=ReturnType<typeof summarizeBackup>;
export default function BackupPanel({job}:{job:ReturnType<typeof useJob>}){
 const [file,F]=useState<File|null>(null),[summary,S]=useState<Summary|null>(null),[ack,A]=useState(false),[checking,C]=useState(false),[error,E]=useState('');
 const picker=useRef<HTMLInputElement>(null),generation=useRef(0);
 function clear(){generation.current++;F(null);S(null);A(false);C(false);E('');if(picker.current)picker.current.value=''}
 async function select(f:File|null){
  const request=++generation.current;F(f);S(null);A(false);E('');C(Boolean(f));if(!f)return;
  try{
   if(f.size>BACKUP_MAX_BYTES)throw Error('Backup exceeds the 140 MB restore limit.');
   const info=summarizeBackup(JSON.parse(await f.text()));
   if(request===generation.current)S(info);
  }catch(e){if(request===generation.current)E('Cannot restore this backup. '+err(e))}
  finally{if(request===generation.current)C(false)}
 }
 function importBackup(){
  if(!file||!canRestoreBackup(summary,ack,checking,job.busy))return;
  void job.run(async()=>{await restore(await file.text());location.reload();return 'Workspace restored.'});
 }
 return <Panel title="Workspace backup & restore"><div className="backup-panel">
  <div className="backup-section stack"><h3>Export backup</h3><p className="muted small-text">Download all saved projects, files, documents, drafts and preferences in one JSON file. AI models, cached tool files and unsaved work are not included.</p><Button primary disabled={job.busy||checking} onClick={()=>job.run(exportWorkspaceBackup)}>Export workspace backup</Button></div>
  <div className="backup-section stack"><h3>Restore backup</h3><p className="muted small-text">Select an ToolKits workspace JSON file from this or another device. Close other ToolKits tabs and finish active processing before restoring.</p><label className="field"><span>Backup file (JSON, up to 140 MB)</span><input ref={picker} type="file" accept=".json,application/json" disabled={job.busy} onChange={e=>void select(e.target.files?.[0]||null)}/></label>
  {file&&<div className="backup-file"><span>{file.name} · {bytes(file.size)}</span><Button disabled={job.busy} onClick={clear}>Clear selection</Button></div>}
  {checking&&<p role="status" className="muted">Checking backup…</p>}
  <Notice error message={error}/>
  {summary&&<div className="backup-summary" role="status"><strong>Backup validated</strong><span>{summary.projects} {summary.projects===1?'project':'projects'} · {summary.files} saved {summary.files===1?'file':'files'} · {summary.settings} settings and draft records</span></div>}
  <label className="checkbox-label"><input type="checkbox" disabled={!summary||checking||job.busy} checked={ack} onChange={e=>A(e.target.checked)}/> Replace current workspace settings and project files with this backup</label>
  <Button disabled={!file||!canRestoreBackup(summary,ack,checking,job.busy)} onClick={importBackup}>Restore backup</Button>
  <p className="muted small-text">Restore replaces, rather than merges, your current workspace. Export a fresh backup first if you want to retain it. Backup files are not encrypted; keep them private.</p></div>
 </div></Panel>
}
