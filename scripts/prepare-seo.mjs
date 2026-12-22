import fs from 'node:fs';
import {categories,tools} from '../src/lib/registry.ts';
const root='dist';
const base=new URL(process.env.OMNIKIT_SITE_URL||'https://rajat-prakash-dhal.github.io/Toolkits/');
if(base.protocol!=='https:'||!base.pathname.endsWith('/')||base.search||base.hash)throw Error('OMNIKIT_SITE_URL must be an HTTPS directory URL ending with /');
const site=base.href;
const repo='https://github.com/Rajat-Prakash-Dhal/Toolkits';
const title='OmniKit — Free Online Tools | PDF, Image, Resume & More';
const description='Free browser-based tools for PDF, image conversion, resume building, flowcharts, video, audio, coding and productivity. No account or file uploads.';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c');
const url=id=>new URL(id?'tools/'+id+'.html':'./',site).href;
const link=t=>'<li><a href="./tools/'+escape(t.id)+'.html">'+escape(t.name)+'</a> — '+escape(t.description)+'</li>';
const app=(t)=>({'@context':'https://schema.org','@type':'WebApplication',name:t?t.name+' — OmniKit':'OmniKit',url:url(t?.id),description:t?t.description:description,operatingSystem:'Any',applicationCategory:'UtilitiesApplication',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},author:{'@type':'Person',name:'Rajat Prakash Dhal'}});
const homeContent='<main class="seo-fallback"><h1>OmniKit — Free online browser tools</h1><p>'+escape(description)+'</p><p>Explore '+tools.length+' utilities across '+categories.length+' collections. Processing runs on your device; saved projects stay in browser storage.</p>'+categories.map(c=>'<section><h2>'+escape(c.name)+'</h2><p>'+escape(c.description)+'</p><ul>'+tools.filter(t=>t.category===c.id).map(link).join('')+'</ul></section>').join('')+'<p><a href="'+repo+'">OmniKit source code on GitHub</a></p><noscript><p>Enable JavaScript to use interactive tools.</p></noscript></main>';
function toolContent(t){
 const cat=categories.find(c=>c.id===t.category),related=tools.filter(x=>x.category===t.category&&x.id!==t.id);
 return '<main class="seo-fallback"><nav><a href="./">OmniKit — All tools</a></nav><h1>'+escape(t.name)+'</h1><p>'+escape(t.description)+'</p><p>'+escape(cat.name)+': use this free tool in your browser without uploading your files to a processing server or creating an account.</p><p role="status">Loading interactive tool…</p><noscript><p>Enable JavaScript to use this tool.</p></noscript>'+(related.length?'<h2>Related tools</h2><ul>'+related.map(link).join('')+'</ul>':'')+'</main>';
}
const template=fs.readFileSync(root+'/index.html','utf8');
if(!template.includes('<!-- SEO_CONTENT -->')||!template.includes('<!-- SEO_METADATA -->'))throw Error('SEO template markers missing');
function page(t){
 const pageTitle=t?t.name+' — Free Online Tool | OmniKit':title;
 const desc=t?t.description+' Free browser-based '+categories.find(c=>c.id===t.category).name.toLowerCase()+' utility. No account or file uploads.':description;
 const canonical=url(t?.id);
 const tags='<link rel="canonical" href="'+canonical+'"><meta name="robots" content="index, follow"><meta property="og:type" content="website"><meta property="og:site_name" content="OmniKit"><meta property="og:title" content="'+escape(pageTitle)+'"><meta property="og:description" content="'+escape(desc)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+new URL('icon-512.png',site).href+'"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+escape(pageTitle)+'"><meta name="twitter:description" content="'+escape(desc)+'"><script type="application/ld+json">'+json(app(t))+'</script>'+(t?'':'<script type="application/ld+json">'+json({'@context':'https://schema.org','@type':'WebSite',name:'OmniKit',url:site,description})+'</script>');
 let html=template.replace(/<title>.*?<\/title>/s,'<title>'+escape(pageTitle)+'</title>').replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,'<meta name="description" content="'+escape(desc)+'">').replace('<!-- SEO_METADATA -->',tags).replace('<!-- SEO_CONTENT -->',t?toolContent(t):homeContent);
 if(t)html=html.replace('<html lang="en">','<html lang="en" data-tool-route="'+escape(t.id)+'">').replace('<head>','<head><base href="../">');
 return html;
}
fs.mkdirSync(root+'/tools',{recursive:true});
fs.writeFileSync(root+'/index.html',page());
for(const t of tools){if(!/^[a-z0-9-]+$/.test(t.id))throw Error('Invalid tool id');fs.writeFileSync(root+'/tools/'+t.id+'.html',page(t))}
fs.writeFileSync(root+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[url(),...tools.map(t=>url(t.id))].map(u=>'<url><loc>'+escape(u)+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Indexable pages:',tools.length+1,'Sitemap:',new URL('sitemap.xml',site).href);
