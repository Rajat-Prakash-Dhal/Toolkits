/** @param {string} input @param {string} [mode] @param {number|string} [indent] */
export const jsonFormat = (input, mode='pretty', indent=2) => JSON.stringify(JSON.parse(input), null, mode==='minify'?0:indent==='\t'?'\t':Number(indent));
export function base64Encode(input) {
  const bytes = new TextEncoder().encode(input); let binary = '';
  for(let i=0;i<bytes.length;i+=8192) binary += String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(binary);
}
export function base64Decode(input, urlSafe=false) {
  let value=input.replace(/\s/g,'');
  if(urlSafe) value=value.replace(/-/g,'+').replace(/_/g,'/');
  if(value.length%4===1 || !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) throw new Error('Invalid Base64 input.');
  value += '='.repeat((4-value.length%4)%4);
  return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(value),c=>c.charCodeAt(0)));
}
export function jwtDecode(input) {
  const parts=input.trim().split('.');
  if(parts.length!==3 || !parts[0] || !parts[1]) throw new Error('Expected a three-part JWT.');
  const header=JSON.parse(base64Decode(parts[0],true)), payload=JSON.parse(base64Decode(parts[1],true));
  return {header,payload,signature:parts[2],expiry: typeof payload.exp==='number'?new Date(payload.exp*1000).toISOString():null};
}
export async function hashText(input,algorithm='SHA-256') {
  const bytes = await crypto.subtle.digest(algorithm,new TextEncoder().encode(input));
  return Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
}
export function uuidList(count=1) {
  count=Number(count); if(!Number.isInteger(count)||count<1||count>100) throw new Error('Choose between 1 and 100 UUIDs.');
  return Array.from({length:count},()=>crypto.randomUUID()).join('\n');
}
export function transformUrl(input, mode='encode') {
  return mode==='decode'?decodeURIComponent(input):encodeURIComponent(input);
}
export function convertTimestamp(input,unit='auto') {
  let date; const v=input.trim();
  if(!v) throw new Error('Enter a timestamp or date.');
  if(/^[+-]?\d+(?:\.\d+)?$/.test(v)) {
    const n=Number(v); date=new Date(unit==='ms'||(unit==='auto'&&Math.abs(n)>=1e11)?n:n*1000);
  } else date=new Date(v);
  if(Number.isNaN(date.getTime())) throw new Error('Enter a valid Unix timestamp or ISO date.');
  return {utc:date.toISOString(),local:date.toString(),seconds:date.getTime()/1000,milliseconds:date.getTime()};
}
export function parseCsv(input, delimiter=',') {
  if(!input.length) return [];
  const rows=[]; let row=[],field='',quoted=false,afterQuote=false;
  const pushField=()=>{row.push(field);field='';afterQuote=false;};
  const pushRow=()=>{pushField();rows.push(row);row=[];};
  for(let i=0;i<input.length;i++){
    const c=input[i];
    if(quoted){if(c==='"'){if(input[i+1]==='"'){field+='"';i++;}else{quoted=false;afterQuote=true;}}else field+=c; continue;}
    if(afterQuote&&c!==delimiter&&c!=='\r'&&c!=='\n') throw new Error('Unexpected character after a closing quote.');
    if(c==='"'){if(field.length)throw new Error('Unexpected quote in an unquoted field.');quoted=true;}
    else if(c===delimiter)pushField();
    else if(c==='\n'||c==='\r'){if(c==='\r'&&input[i+1]==='\n')i++;pushRow();}
    else field+=c;
  }
  if(quoted)throw new Error('Unclosed quoted CSV field.');
  if(row.length||field.length||afterQuote||input.endsWith(delimiter))pushRow();
  return rows;
}
export function csvToJson(input,delimiter=',') {
  const rows=parseCsv(input.replace(/^\uFEFF/,''),delimiter);
  if(!rows.length)return '[]';
  const headers=rows.shift();
  if(headers.some(x=>!x)||new Set(headers).size!==headers.length)throw new Error('CSV headers must be non-empty and unique.');
  return JSON.stringify(rows.map((r,i)=>{
    if(r.length!==headers.length)throw new Error('Row '+(i+2)+' has '+r.length+' fields; expected '+headers.length+'.');
    return Object.fromEntries(headers.map((h,j)=>[h,r[j]]));
  }),null,2);
}
export function jsonToCsv(input,delimiter=',') {
  const arr=JSON.parse(input);
  if(!Array.isArray(arr)||arr.some(x=>x===null||typeof x!=='object'||Array.isArray(x)))throw new Error('Expected a JSON array of objects.');
  if(!arr.length)return '';
  const headers=[...new Set(arr.flatMap(Object.keys))];
  const quote=v=>{let s=v==null?'':typeof v==='object'?JSON.stringify(v):String(v);return s.includes(delimiter)||/["\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
  return [headers.map(quote),...arr.map(x=>headers.map(h=>quote(Object.hasOwn(x,h)?x[h]:'')))].map(r=>r.join(delimiter)).join('\r\n');
}
export function diffLines(a,b) {
  const left=a===''?[]:a.replace(/\r\n/g,'\n').split('\n'),right=b===''?[]:b.replace(/\r\n/g,'\n').split('\n');
  if(left.length>1000||right.length>1000)throw new Error('Comparison supports up to 1,000 lines per input.');
  const cols=right.length+1, matrix=new Uint16Array((left.length+1)*cols);
  for(let i=left.length-1;i>=0;i--)for(let j=right.length-1;j>=0;j--)matrix[i*cols+j]=left[i]===right[j]?1+matrix[(i+1)*cols+j+1]:Math.max(matrix[(i+1)*cols+j],matrix[i*cols+j+1]);
  let i=0,j=0;const result=[];
  while(i<left.length||j<right.length){
    if(i<left.length&&j<right.length&&left[i]===right[j]){result.push({type:'same',line:left[i],old:i+1,new:j+1});i++;j++;}
    else if(i<left.length&&(j>=right.length||matrix[(i+1)*cols+j]>=matrix[i*cols+j+1])){result.push({type:'removed',line:left[i],old:++i});}
    else{result.push({type:'added',line:right[j],new:++j});}
  }
  return result;
}
export function regexMatches(pattern,flags,input) {
  if(!pattern)throw new Error('Enter a regular expression.');
  const re=new RegExp(pattern,flags);
  const matches=[];
  if(!re.global){const m=re.exec(input);if(m)matches.push({match:m[0],index:m.index,groups:m.slice(1)});}
  else for(const m of input.matchAll(re)){matches.push({match:m[0],index:m.index,groups:m.slice(1)});if(matches.length>=500)break;}
  return matches;
}
export function cronField(field, min,max,weekday=false) {
  const result=new Set();
  for(const token of field.split(',')){
    const parts=token.split('/');if(parts.length>2)throw new Error('Invalid cron step: '+token);
    const step=parts.length===2?Number(parts[1]):1;
    if(!/^\d+$/.test(String(step))||step<1||step>max-min+1|| (parts.length===2&&!/^\d+$/.test(parts[1])))throw new Error('Invalid cron step: '+token);
    let start,end;
    if(parts[0]==='*'){start=min;end=max;}
    else if(/^\d+-\d+$/.test(parts[0]))[start,end]=parts[0].split('-').map(Number);
    else if(/^\d+$/.test(parts[0])){start=Number(parts[0]);end=parts.length===2?max:start;}
    else throw new Error('Invalid cron field: '+token);
    if(start<min||end>max||start>end)throw new Error('Cron value out of range: '+token);
    for(let n=start;n<=end;n+=step)result.add(weekday&&n===7?0:n);
  }
  return result;
}
export function nextCron(expression,from=new Date(),count=5){
  const fields=expression.trim().split(/\s+/);if(fields.length!==5)throw new Error('Use five fields: minute, hour, day, month, weekday.');
  const [minute,hour,day,month,weekday]=fields.map((f,i)=>cronField(f,...[[0,59],[0,23],[1,31],[1,12],[0,7]][i],i===4));
  const out=[];const time=new Date(Math.floor(from.getTime()/60000)*60000+60000);const limit=new Date(from.getTime());limit.setUTCFullYear(limit.getUTCFullYear()+6);
  while(time<=limit&&out.length<count){
    const dayMatch=day.has(time.getUTCDate()),weekdayMatch=weekday.has(time.getUTCDay());
    const calendarMatch=fields[2].startsWith('*')||fields[4].startsWith('*')?dayMatch&&weekdayMatch:dayMatch||weekdayMatch;
    if(!month.has(time.getUTCMonth()+1)||!calendarMatch){time.setUTCHours(24,0,0,0);continue;}
    if(hour.has(time.getUTCHours())&&minute.has(time.getUTCMinutes()))out.push(time.toISOString());
    time.setUTCMinutes(time.getUTCMinutes()+1);
  }
  if(!out.length)throw new Error('No matching run found within six years.');
  return out;
}
export function sqlFormat(input) {
  if(!input.trim())return '';
  // A conservative lexical formatter, not a dialect-aware parser.
  const re= /(?:--[^\r\n]*|\/\*[\s\S]*?\*\/|\$(\w*)\$[\s\S]*?\$\1\$|'(?:''|[^'])*'|"(?:""|[^"])*"|\x60(?:\x60\x60|[^\x60])*\x60|\[[^\]]*\]|[A-Za-z_][\w$]*|\s+|.)/g;
  const tokens=input.match(re)||[];
  const major=new Set(['SELECT','FROM','WHERE','JOIN','HAVING','LIMIT','OFFSET','UNION','VALUES','SET','RETURNING','INSERT','UPDATE','DELETE','WITH','GROUP','ORDER','LEFT','RIGHT','INNER','OUTER','FULL','CROSS']);
  const keywords=new Set([...major,'AS','ON','AND','OR','NOT','NULL','IS','IN','BY','DISTINCT','ASC','DESC','INTO','ALL','CASE','WHEN','THEN','ELSE','END','BETWEEN']);
  let out='',previous='',depth=0,space=false;
  for(let token of tokens){
    if(/^\s+$/.test(token)){space=true;continue;}
    const u=token.toUpperCase(), word=/^[A-Za-z_][\w$]*$/.test(token);if(word&&keywords.has(u)&&previous!=='.')token=u;
    if(token===')')depth=Math.max(0,depth-1);
    const joined=(u==='JOIN'&&['LEFT','RIGHT','INNER','OUTER','FULL','CROSS'].includes(previous))||(u==='OUTER'&&['LEFT','RIGHT','FULL'].includes(previous));
    if(word&&major.has(u)&&!joined&&previous!=='.'&&out.trim()&&space)out=out.trimEnd()+'\n'+'  '.repeat(depth);
    else if(space&&out&&!/\s$/.test(out))out+=' ';
    out+=token;
    if(token.startsWith('--'))out+='\n';
    if(token==='(')depth++;
    if(token===';')out+='\n';
    previous=token;space=false;
  }
  return out.trim();
}
