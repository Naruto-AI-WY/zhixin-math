// Local exam notation. Raw answers, saved records and audio transcripts are never rewritten.
// HTML uses native MathML. The same tokens drive the SVG diagrams and exported lessons.
const sheetMath=(()=>{
 const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const vulgar={'½':'1/2','⅓':'1/3','⅔':'2/3','¼':'1/4','¾':'3/4','⅛':'1/8','⅜':'3/8','⅝':'5/8','⅞':'7/8','⅕':'1/5','⅖':'2/5','⅗':'3/5','⅘':'4/5','⅙':'1/6','⅚':'5/6'};
 const power='⁰¹²³⁴⁵⁶⁷⁸⁹';
 const keyboard=s=>String(s).replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248))
  .replace(/[⁄∕／]/g,'/').replace(/([0-9])([½⅓⅔¼¾⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚])/g,'$1又$2')
  .replace(/[½⅓⅔¼¾⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚]/g,c=>vulgar[c]);
 const normalize=s=>keyboard(s)
  .replace(/([0-9]) *又 *(?=\d+\/\d)/g,'$1又')
  .replace(/[－﹣-]/g,'−').replace(/＋/g,'+').replace(/＝/g,'=').replace(/＞/g,'>').replace(/＜/g,'<')
  .replace(/(?<=[0-9a-z)])\^(\d+)/g,(_,n)=>[...n].map(v=>power[v]).join(''));
 // Display typed algebra independently of numeric mixed numbers.
 // Do not compact arbitrary prose, dates, or a whole number followed by a numeric fraction.
 function expression(value){
  const original=String(value);
  const source=normalize(original.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248))).replace(/[*·⋅]/g,'×');
  if(!/[abcxyn]/.test(source)||/[^\d.abcxyn()\[\]×÷+−/\s]/.test(source)||/\d\s+\d/.test(source))return original;
  const compact=source.replace(/\s+/g,'').replace(/(^|[^\d.])\.(?=\d)/g,(_,lead)=>lead+'0.');
  // For chained division and nested fractions, keep the original order and parentheses explicit.
  // Mask complete fractions first, so a/2 + b/3 still has two independent fraction bars.
  if(!compact.includes('/'))return compact;
  const groups=compact.replace(standaloneFraction,'F');
  if(groups.includes('/')||groups.includes('÷F'))return compact.replaceAll('/','÷');
  return compact.replace(/([\d)abcxyn\]])(?=(?:\([^()]+\)|[abcxyn])\/)/g,'$1×')
 }
 const number=String.raw`\d+(?:\.\d+)?`, variable='[abcdkmnpxyz]', symbol=String.raw`[⁰¹²³⁴⁵⁶⁷⁸⁹]+`;
 const simple=`(?:${number}|${variable}(?:${symbol})?)`;
 // Parentheses around a compound numerator group its terms. Parentheses outside a
 // fraction are kept, in particular the ones distinguishing −4² from (−4)².
 const compound=`(?:\\([−+\\d.abcdkmnpxyz ×÷]{1,45}\\)|${simple})`;
 const fraction=`(?:(\\d+)(?:又| +))?(${compound})/(${compound})`;
 const standaloneFraction=new RegExp(compound+'/'+compound,'g');
 const atom=new RegExp(`${fraction}|${number}|${variable}|${symbol}|[+−×÷=()<>≤≥≠≈±|\\[\\]□]`,'gy');
 const isVar=c=>/^[abcdkmnpxyz]$/.test(c);
 const sup=c=>power.includes(c[0]);
 const isOp=c=>/^[+−×÷=<>≤≥≠≈±]$/.test(c);
 const isNum=c=>/^\d/.test(c);
 const isClose=c=>c===')'||c===']';
 const isOpen=c=>c==='('||c==='[';
 const clean=n=>n.startsWith('(')?n.slice(1,-1):n;
 const powerNumber=c=>[...c].map(v=>power.indexOf(v)).join('');
 function read(s){
  const pieces=[];let i=0,last=0;
  while(i<s.length){
   if(!/[0-9abcdkmnpxyz+−×÷=()<>≤≥≠≈±|□\[]/.test(s[i])||/[a-zA-Z]/.test(s[i])&&/[a-zA-Z]/.test(s[i+1]||'')&&/[a-zA-Z]{3}/.test(s.slice(i,i+3))){i++;continue}
   const start=i,tokens=[];let canSign=true,bar=false;
   while(i<s.length){
    atom.lastIndex=i;
    const m=atom.exec(s);if(!m)break;
    const [v,whole,a,b]=m;
    if(isVar(v)&&(/[A-Z]/i.test(s[i-1]||'')&&i===start||/[A-Z]/.test(s[atom.lastIndex]||'')))break;
    if(isNum(v)&&tokens.length&&(tokens.at(-1).type==='num'||tokens.at(-1).type==='frac'))break;
    const type=b?'frac':isNum(v)?'num':sup(v)?'power':isVar(v)?'var':v==='|'?(bar?'close':'open'):isClose(v)?'close':isOpen(v)?'open':v==='□'?'box':canSign&&/[+−±]/.test(v)?'sign':'op';
    const comparison=type==='box'&&['num','frac','var','close','power'].includes(tokens.at(-1)?.type);
    tokens.push({type,v,whole,n:a?clean(a):'',d:b?clean(b):'',comparison});
    if(v==='|')bar=!bar;
    canSign=comparison||['open','op','sign'].includes(type);
    i=atom.lastIndex;
    while(s[i]===' ')i++;
   }
   if(!tokens.length){i++;continue}
   while(s[i-1]===' ')i--;
   const raw=s.slice(start,i);
   if(tokens.length===1&&!['frac','var','sign','op'].includes(tokens[0].type))continue;
   if(!tokens.some(t=>['frac','num','var','power','box'].includes(t.type))&&!/^[−+<>≤≥=×÷]$/.test(raw))continue;
   if(/^[a-z]+$/i.test(raw)&&raw.length>2||/[A-Za-z]/.test(s[start-1]||'')&&/^[a-z]/i.test(raw))continue;
   if(start>last)pieces.push({text:s.slice(last,start)});
   pieces.push({tokens,raw});last=i
  }
  if(last<s.length)pieces.push({text:s.slice(last)});
  return pieces
 }
 // Give screen readers the same grouping as the narration.
 function spoken(tokens){
  let result='';
  for(let k=0;k<tokens.length;k++){
   const t=tokens[k],a=tokens[k+1],b=tokens[k+2];
   const minus=t.type==='sign'&&t.v==='−';
   if(t.v==='|'&&t.type==='open'||minus&&a?.v==='|'){
    const start=k+(minus?2:1);
    const end=tokens.findIndex((item,j)=>j>=start&&item.v==='|'&&item.type==='close');
    if(end!==-1){
     result+=spoken(tokens.slice(start,end))+'的绝对值'+(minus?'的相反数':'');
     k=end;continue
    }
   }
   if(minus&&a?.type==='num'&&b?.type==='power'){
    result+=say(a)+say(b)+'的相反数';k+=2;continue
   }
   if(t.v==='('&&a?.type==='sign'&&b?.type==='num'&&tokens[k+3]?.v===')'&&tokens[k+4]?.type==='power'){
    result+=say(a)+say(b)+say(tokens[k+4]);k+=4;continue
   }
   result+=say(t)
  }
  return result
 }
 function say(t){
  if(t.type==='box')return t.comparison?'，比较符号，':'空格';
  if(t.type==='frac'){
   const part=s=>isVar(s)?s:read(s).map(p=>p.tokens?'左括号'+spoken(p.tokens)+'右括号':p.text).join('');
   return (t.whole?t.whole+'又':'')+part(t.d)+'分之'+part(t.n)
  }
  if(t.type==='power')return '的'+(t.v==='²'?'平方':t.v==='³'?'立方':powerNumber(t.v)+'次方');
  if(t.type==='sign')return t.v==='−'?'负':t.v==='+'?'正':'正负';
  return ({'−':'减','+':'加','×':'乘','÷':'除以','=':'等于','<':'小于','>':'大于','≤':'小于或等于','≥':'大于或等于','≠':'不等于','≈':'约等于','(':'左括号',')':'右括号','[':'左中括号',']':'右中括号','|':t.type==='open'?'绝对值开始':'绝对值结束'})[t.v]||t.v
 }
 function row(tokens){
  const items=[],stack=[];
  for(const {type,v,whole,n,d} of tokens){
   if(type==='frac'){
    const term=x=>'<mrow>'+read(x).map(p=>p.tokens?row(p.tokens):'<mn>'+safe(p.text)+'</mn>').join('')+'</mrow>';
    items.push('<mrow>'+(whole?'<mn>'+whole+'</mn><mspace width=".08em"/>':'')+'<mfrac>'+term(n)+term(d)+'</mfrac></mrow>')
   }else if(type==='power'){
    items.push('<msup>'+(items.pop()||'<mrow/>')+'<mn>'+powerNumber(v)+'</mn></msup>')
   }else if(type==='num')items.push('<mn>'+v+'</mn>');
   else if(type==='var')items.push('<mi>'+v+'</mi>');
   else if(type==='box')items.push('<mtext>□</mtext>');
   else if(type==='sign')items.push('<mo form="prefix" lspace="0" rspace=".04em">'+v+'</mo>');
   else if(type==='open')stack.push([items.length,v]);
   else if(type==='close'&&stack.length){
    const [start,left]=stack.pop(),inside=items.splice(start).join('');
    const delim=c=>'<mo fence="true" stretchy="'+inside.includes('<mfrac>')+'" lspace=".04em" rspace=".04em">'+c+'</mo>';
    items.push('<mrow>'+delim(left)+inside+delim(v)+'</mrow>')
   }
   else items.push('<mo lspace=".19em" rspace=".19em">'+safe(v)+'</mo>')
  }
  for(const [i,v] of stack.reverse())items.splice(i,0,'<mo stretchy="false">'+v+'</mo>');
  return items.join('')
 }
 function inline(tokens){
  // Permit the long calculation lines to wrap before a relation/operation.
  const chunks=[[]];let depth=0;
  for(const t of tokens){
   if(!depth&&t.type==='op'&&chunks.at(-1).length&&
      (tokens.length>10||tokens.filter(x=>x.type==='frac').length>2)&&
      (/[=<>≤≥]/.test(t.v)||tokens.length>16&&(/[+−]/.test(t.v)||chunks.at(-1).length>=9&&t.v==='÷')))chunks.push([]);
   chunks.at(-1).push(t);
   if(t.type==='open')depth++;
   if(t.type==='close')depth=Math.max(depth-1,0)
  }
  return chunks.map(ts=>'<math class="zx-math" aria-label="'+safe(spoken(ts))+'"><mrow>'+row(ts)+'</mrow></math>').join('<wbr>')
 }
 const zhDigits='零一二三四五六七八九';
 function zhNumber(n){
  if(zhDigits.includes(n))return zhDigits.indexOf(n);
  const [a,b]=n.split('十');return 10*(a?zhDigits.indexOf(a):1)+(b?zhDigits.indexOf(b):0)
 }
 // Transcripts are kept as speech. Only their presentation changes.
 function notation(s){
  return s.replace(/(负)?(?:([一二三四五六七八九])又)?([一二三四五六七八九]?十[一二三四五六七八九]?|[一二三四五六七八九])分之([一二三四五六七八九]?十[一二三四五六七八九]?|[一二三四五六七八九])/g,(_,neg,w,d,n)=>
   (neg?'−':'')+(w?zhNumber(w)+'又':'')+zhNumber(n)+'/'+zhNumber(d))
 }
 function html(value,caption=false){
  const source=expression(value);
  const input=normalize(caption?notation(source):source).replace(/\((\d+\/\d+)\)(?=[abcdmnxy])/g,'$1');
  const parts=read(input);
  return parts.map((p,i)=>{
   if(!p.tokens)return safe(p.text);
   const formula=inline(p.tokens),next=parts[i+1];
   // Short fraction captions should not leave punctuation alone on the next line.
   if(caption&&p.tokens.length<=4&&/^[，。？！、]/.test(next?.text||'')){
    const end=next.text[0];next.text=next.text.slice(1);
    return '<span class="zx-join">'+formula+end+'</span>'
   }
   return formula
  }).join('')
 }
 function put(node,value,caption=false){
  const s=String(value);
  if(needs(s)||caption&&s.includes('分之'))node.innerHTML=html(s,caption);else node.textContent=s
 }
 const needs=v=>/[\dabcdyxnm)](?:[\/／⁄∕][\d(abcdyxnm]|[⁰¹²³⁴⁵⁶⁷⁸⁹]|\^\d)|[¼½¾⅓⅔⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚]|[−﹣－-]\s*[０-９\d(abcdmnxy|]|[+＋×÷±=＝≥≤<>|][ （(\d０-９a-z−-]|[\d)²xyzabmncd]\s*[+＋−×÷=＝≥≤<>＞＜|]|[０-９][／/]|(?<![A-Za-z])[abcdmnxy](?![A-Za-z])/u.test(v);
 function typeset(root){
  if(!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),hits=[];
  while(walker.nextNode()){
   const n=walker.currentNode,el=n.parentElement,s=n.data;
   if(!el||!needs(s)||el.closest('svg,math,zx-line,.rp-sheet,.zx-raw,textarea,select,script,style,time,code,[contenteditable],.dc-shortcuts,.bc-progress,.dc-progress'))continue;
   if(/\d{4}-\d\d-\d\d|https?:\/\/|[a-zA-Z]:\\/.test(s))continue;
   hits.push(n)
  }
  for(const n of hits){
   const line=document.createElement('zx-line');line.innerHTML=html(n.data);
   if(line.querySelector('math'))n.replaceWith(line)
  }
 }
 function set(host,markup){host.innerHTML=markup;typeset(host)}


 // SVG runs are built from real text and rules, so they survive rasterising to MP4.
 const ctx=document.createElement('canvas').getContext('2d');
 const family='Cambria Math, Cambria, Times New Roman, Microsoft YaHei, serif', ui='Microsoft YaHei, sans-serif';
 const cache=new Map();
 function layout(source,z,weight){
  const key=source+'|'+z+'|'+weight;
  if(cache.has(key))return cache.get(key);
  const parts=read(normalize(expression(source)));
  let offset=0,art='';
  const measure=(s,size,font=family,italic=false)=>{
   ctx.font=(italic?'italic ':'')+weight+' '+size+'px '+font;
   return ctx.measureText(s).width
  };
  const label=(x,y,s,size,font=family,italic=false,anchor='start')=>
   `<text x="${x}" y="${y}" font-size="${size}" font-family="${font}" font-style="${italic?'italic':'normal'}" text-anchor="${anchor}">${safe(s)}</text>`;
  function run(s,size=z,font=family,italic=false,raise=0){
   art+=label(offset,size*.325-raise,s,size,font,italic);
   offset+=measure(s,size,font,italic)
  }
  for(const p of parts){
   if(!p.tokens){run(p.text,z,ui);continue}
   const tall=p.tokens.some(t=>t.type==='frac');
   for(const {type,v,whole,n,d} of p.tokens){
    if(type==='frac'){
     if(whole)run(whole);
     const f=z*.76,width=Math.max(measure(n,f),measure(d,f))+.24*z;
     offset+=.08*z;
     art+=label(offset+width/2,-.17*z,n,f,family,isVar(n),'middle')+
      `<path d="M${offset} 0h${width}" stroke="currentColor" fill="none" stroke-width="${Math.max(1.25,.068*z)}"/>`+
      label(offset+width/2,.66*z,d,f,family,isVar(d),'middle');
     offset+=width+.08*z
    }else if(type==='power')run(powerNumber(v),z*.67,family,false,z*.44);
    else if(tall&&(type==='open'||type==='close')){
     if(v==='|'){
      art+=`<path d="M${offset+.14*z} ${-z*.82}v${z*1.64}" stroke="currentColor" stroke-width="${z*.072}"/>`;
      offset+=z*.28
     }else{
      art+=`<g transform="translate(${offset} 0) scale(1 1.58)">${label(0,z*.27,v,z)}</g>`;
      offset+=measure(v,z)
     }
    }else{
     const op=type==='op';
     if(op)offset+=z*.17;
     run(v,z,family,type==='var');
     if(op||type==='sign')offset+=z*(op?.17:.04)
    }
   }
  }
  const result={width:offset,art,description:parts.map(p=>p.tokens?spoken(p.tokens):p.text).join('')};
  if(cache.size>=420)cache.clear();cache.set(key,result);return result
 }
 function svg(x,y,value,color,z=20,weight=600,anchor='middle',center=false,limit=Infinity){
  const raw=String(value);
  if(!needs(raw)&&!/[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(raw)){
   return `<text x="${x}" y="${y}" font-size="${z}" font-weight="${weight}" text-anchor="${anchor}" fill="${color}"${center?' dominant-baseline="central"':''}>${safe(raw)}</text>`
  }
  const {art,width,description}=layout(raw,z,weight);
  const scale=Math.min(1,limit/Math.max(1,width));
  const left=x-(anchor==='middle'?.5:anchor==='end'?1:0)*width*scale;
  return `<g class="zx-svg" transform="translate(${left} ${center?y:y-z*.34}) scale(${scale})" fill="${color}" color="${color}" font-weight="${weight}" aria-label="${safe(description)}">${art}</g>`
 }
 // Share one exact parse among grading, lowest-terms checks, and the on-screen preview.
 // Normalize only keyboard symbols. A superscript such as ² must not become an extra digit.
 function inputNumber(raw){
  const invalid=(error='请填写数字或分数，省略单位和计算过程。')=>({error});
  if(typeof raw!=='string'||!raw.length||raw.length>160)return invalid();
  let text=keyboard(raw).trim().replace(/[−﹣－]/g,'-').replace(/[﹢＋]/g,'+').replace(/．/g,'.').replace(/（/g,'(').replace(/）/g,')');
  const outer=/^([+-]?)\s*\(([^()]+)\)$/.exec(text);
  if(outer){
   const inside=outer[2].trim();
   if(!inside||outer[1]&&/^[+-]/.test(inside))return invalid('只写一个正负号，分母写成正数。');
   text=outer[1]+inside
  }
  const sign=text[0]==='-'?-1n:1n;
  const prefix=sign<0?'−':text[0]==='+'?'+':'';
  const unsigned=text.replace(/^[+-]\s*/,'');
  const f=/^(?:(\d+)(?:\s*又\s*|\s+))?(\d+)\s*\/\s*(\d+)$/.exec(unsigned);
  if(f){
   const d=BigInt(f[3]),n=BigInt(f[2]),mixed=f[1]!==undefined;
   if(!d)return invalid('分母不能是 0。再看看，整体要平均分成几份？');
   if(mixed&&n>=d)return invalid('带分数的分数部分要小于 1。先把够一个整体的部分提到整数里。');
   let a=n,b=d;
   while(b)[a,b]=[b,a%b];
   const whole=BigInt(f[1]||'0');
   const display=prefix+(mixed?whole+'又':'')+n+'/'+d;
   return {top:sign*(whole*d+n),bottom:d,display,lowest:a===1n&&d>1n,common:a};
  }
  if(/\/\s*[+-]/.test(unsigned))return invalid('请把分母写成正数。分数的正负号写在整个分数前面。');
  if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(unsigned)){
   if(unsigned.includes('/'))return invalid('分子和分母都要写成整数。输入带分数时，在整数后留一个空格。');
   return invalid()
  }
  const [unit,tail='']=unsigned.split('.');
  return {top:sign*BigInt(unit+tail),bottom:10n**BigInt(tail.length),display:prefix+(unsigned.startsWith('.')?'0':'')+unsigned,lowest:!/[1-9]/.test(tail)}
 }
 function reduceTip(parsed){
  if(parsed.common>1n)return '数值正确。分子、分母还能同时除以 '+parsed.common+'，请再约分。';
  return '数值正确。请写成整数或最简分数，带分数也可以。'
 }
 const answer=v=>inputNumber(v).display??expression(v);
 return {set,put,html,typeset,svg,notation,keyboard,normalize,needs,inputNumber,expression,answer,reduceTip};
})();


// A native text field remains editable. The preview uses its own DOM and never
// changes the saved value, caret, form name, or the number used by the grader.
(()=>{
 let box,field;
 const hide=()=>{box?.remove();field=null};
 function refresh(el){
  if(!el?.isConnected||el!==document.activeElement||!el.matches('input:not([type]),input[type=text]')||
    !el.closest('#dcForm,#basicForm,.gt-body,#hpQuiz,.sc-card,#solve,#amend,.fields')||!el.getClientRects().length)return hide();
  const parsed=sheetMath.inputNumber(el.value);
  const text=parsed.display??sheetMath.normalize(sheetMath.expression(el.value.trim()));
  const algebra=/[xyabcn]/.test(text)&&/^[xyabcn()\[\]−+\d.×÷/ ]+$/.test(text);
  if(text.length>60||!algebra&&parsed.error&&text.includes('/')||!algebra&&!(/^[+−]?(\d+(?:又| +))?\d+\/[1-9]\d*$/.test(text)||
   /^[−+]?\d+(?:\.\d+)?$/.test(text)&&text.includes('−')||
   /[xyabcmn]/.test(text)&&/^[xyabcmn()−+\d× ]+$/.test(text)))return hide();
  field=el;
  if(!box){box=document.createElement('div');box.className='zx-preview';box.setAttribute('role','status')}
  box.innerHTML=sheetMath.html(text);
  if(!box.isConnected)document.body.append(box);
  const r=el.getBoundingClientRect(),w=box.offsetWidth,h=box.offsetHeight;
  const inside=w+text.length*parseFloat(getComputedStyle(el).fontSize)*.75+42<r.width&&h<=r.height;
  const y=inside?r.top+(r.height-h)/2:r.top>h+4?r.top-h-4:r.bottom+4;
  box.style.left=Math.max(4,Math.min(innerWidth-w-5,r.right-w-9))+'px';box.style.top=y+'px';
  box.classList.toggle('zx-in',inside)
 }
 for(const event of ['input','focusin'])document.addEventListener(event,e=>{
  if(e.target instanceof HTMLInputElement&&!e.isComposing)refresh(e.target)
 });
 document.addEventListener('focusout',e=>{if(e.target===field)hide()});
 window.addEventListener('resize',hide);window.addEventListener('scroll',hide,true);
 window.addEventListener('hashchange',hide);
})();
