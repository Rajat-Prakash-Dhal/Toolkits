import {Component,type ReactNode} from 'react';
export class ToolBoundary extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<section className="panel"><div className="panel-body"><h2>Unable to open this tool</h2><p className="muted">If you are offline, reconnect and download the collection from Storage & offline. Otherwise reload to retry. Saved project files and settings are unaffected.</p><button className="btn primary" onClick={()=>location.reload()}>Reload ToolKits</button></div></section>:this.props.children}
}
