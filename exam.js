// Store topic/variant pairs only. Recreate both paper and key locally from these pairs.
const practiceExam=(()=>{
 const labels=['','代数式与等式','辨认非负数','乘积与倒数','系数的写法','相同因数与乘方','分组中的空位','原点与距离','最大公因数','相反数与倒数','时间换算与约分','正负数的意义','乘方与因数配对','相反数和倒数','两位数的表示','绝对值与代入','比较负数大小','图形规律与间隔','数轴上的距离和','有理数加减','乘方与运算顺序','分数混算与负号','分配律与通分','去括号与代入','阴影面积与列式','连续涨跌','位置与路程','自选 · 连除新定义'];
 const section=['选择题','填空题','计算题','解答题'];
 const spread=[1,6,10,16,17,12,15,21,18,24,25,26];
 const scores={6:[12,14,16,18,20,20],12:[6,6,6,6,8,8,10,10,10,10,10,10],18:[5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,8,8]};
 const signed=n=>String(n).replace('-','−');
 const wrap=n=>n<0?'('+signed(n)+')':String(n);
 const power=n=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[n];
 function fig24(w,h,d,x){
  const s=Math.min(171/w,87/h),a=18,b=16,c=a+w*s,l=b+h*s,e=c-d*s,f=l-x*s;
  const t=(u,v,z)=>`<text x="${u}" y="${v}" text-anchor="middle">${z}</text>`;
  return `<svg class="ex-geo" viewBox="0 0 ${c+25} ${l+21}" aria-label="长方形 ABCD 内的四边形 AEFC 为阴影部分" role="img">
    <path d="M${a} ${b}H${e}L${c} ${f}V${l}Z" fill="#d2dbd9"/>
    <path stroke="currentColor" stroke-width="1.5" fill="none" d="M${a} ${b}H${c}V${l}H${a}Z M${a} ${b}L${c} ${l} M${e} ${b}L${c} ${f}"/>
    <g font-family="Cambria,serif" font-style="italic" font-size="14" fill="currentColor">${t(a-7,b-3,'A')+t(c+8,b-3,'B')+t(a-7,l+13,'D')+t(c+8,l+13,'C')+t(e,b-4,'E')+t(c+10,f+4,'F')}</g></svg>`
 }
 function axis(a,b){
  const lo=a-2,hi=b+2,x=i=>Math.round(12+(i-lo)*334/(hi-lo));
  let art='<path d="M4 17H363l-8 -4m8 4l-8 4" stroke="currentColor" fill="none" stroke-width="1.4"/>';
  for(let i=lo;i<=hi;i++)art+=`<path d="M${x(i)} 17v-5" stroke="currentColor"/>`;
  for(const i of [a,0,b])art+=`<text x="${x(i)}" y="32" text-anchor="middle">${signed(i)}</text>`;
  return `<svg class="ex-axis" role="img" aria-label="数轴，每格一个单位" viewBox="0 0 370 37" font-size="14" font-family="Cambria,serif">${art}</svg>`
 }
 function question(id,s){
  const mode=s%3,round=Math.floor(s/3),k=2+s%8,d=2+round%7,u=2+(round+3*s)%9;
  const item=(type,q,answer,why,extra={})=>({id,s,type,q,answer:String(answer),why,...extra});
  const fill=(q,ans,why,extra)=>item(1,q,ans,why,extra);
  const calc=(q,ans,why)=>item(2,q,ans,why);
  const word=(q,ans,why,extra)=>item(3,q,ans,why,extra);
  switch(id){
   case 2:{
    const other=u+10,zero=s%2===0,last=mode===0?'−|−'+other+'|':'|−'+other+'|',count=1+Number(zero)+Number(mode!==0);
    return fill(`在 −${k}、${zero?0:'−'+(other+2)}、−(−${k+1})、${last}、−1/${d} 中，有几个非负数？`,count+' 个',`非负数包括正数和零。−(−${k+1}) = ${k+1}，${last} = ${mode===0?'−':''}${other}。${zero?'还要算上 0。':'其余三个数都小于 0。'}`)
   }
   case 3:{
    const n=k+d,neg=mode!==1;
    return fill(`□ × ${wrap(neg?-n:n)} = 1，方框里应填什么数？`,(neg?'−':'')+'1/'+n,`乘积为 1 的两个数互为倒数。${neg?'负数的倒数仍是负数。':'正数的倒数仍是正数。'}把答案乘回去检查。`)
   }
   case 4:{
    const n=k*d+1;
    return fill(`请按代数式书写规范表示 ${k}又1/${d} 与 x 的积。`,`(${n}/${d})x`,`带分数作系数要先化成假分数。分子是 ${k} × ${d} + 1 = ${n}，分母仍是 ${d}。`)
   }
   case 5:{
    const n=2+round%5,y=mode===1?-k:k;
    return fill(`${n} 个 ${wrap(y)} 相乘，写成乘方形式，再求出积。`,`${wrap(y)}${power(n)} = ${signed(y**n)}`,`底数是每个因数 ${signed(y)}，指数是因数的个数 ${n}。它们之间一共有 ${n-1} 个乘号。`)
   }
   case 7:{
    const len=2+s%31;
    return fill(`数轴上，到原点距离为 ${len} 个单位长度的点所表示的数有哪些？`,`−${len} 和 ${len}`,`从 0 向左或向右各走 ${len} 格，这两个点表示的数互为相反数。`)
   }
   case 8:{
    const n=3+s%24;
    return fill(`求 ${2*n} 和 ${3*n} 的最大公因数。`,n,`${2*n} = ${n} × 2，${3*n} = ${n} × 3。剩下的 2 和 3 互质，所以最大公因数是 ${n}。`)
   }
   case 9:{
    const n=k*d+1;
    return fill(`分别写出 −${k}又1/${d} 的相反数和倒数。`,`${k}又1/${d}，−${d}/${n}`,`原数为 −${n}/${d}。相反数相加得 0，倒数相乘得 1。取倒数时要保留负号。`)
   }
   case 11:{
    const n=5+s%42;
    return fill(`若把水面上升 ${k} 厘米记作 +${k} 厘米，下降 ${n} 厘米应记作多少厘米？`,`−${n} 厘米`,`约定上升为正，下降就是负方向。下降的厘米数为 ${n}，记录时应带负号。`)
   }
   case 13:{
    const n=2+s%31;
    return fill(`a 与 b 互为相反数，c 与 d 互为倒数。求 (a + b)² − ${n}cd 的值。`,signed(-n),`a + b = 0，cd = 1，代入得 0 − ${n} × 1 = −${n}。`)
   }
   case 14:{
    const tens=1+s%9,ones=round%9+1;
    return fill(`两位数的十位数字为 ${tens}，个位数字为 a。用含 a 的式子表示它，再求 a = ${ones} 时的值。`,`${tens*10} + a，${10*tens+ones}`,`十位上的 ${tens} 表示 ${10*tens}，再加个位上的数，得到 ${10*tens} + ${ones} = ${10*tens+ones}。`)
   }
   case 16:{
    const n=2+s%8,p=2+(round+s)%5,big=mode===1||round%2===1,p1=big?p+1:p,p2=big?p:p+1;
    const a=`−${n}又${p1-1}/${p1}`,b=`−${n}又${p2-1}/${p2}`;
    const l=mode===2?'−|'+a+'|':a,r=mode===2?b:'−|'+b+'|';
    return fill(`比较大小，在方框里填“＞”“＜”或“＝”。　${l}　□　${r}`,big?'＜':'＞',`绝对值外的负号要保留。两边分别是 ${a} 和 ${b}。通分后，分数部分分别是 ${(p1-1)*p2}/${p1*p2} 和 ${(p2-1)*p1}/${p1*p2}。负数离 0 越近越大。`,{inline:true})
   }
   case 17:if(mode===0){
    const size=3+round%4,n=5+round%11,shape=['三角形','四边形','五边形','六边形'][size-3];
    return fill(`用小棒摆一排${shape}，每边一根。每添一个只与前一个共用一条边。摆 ${n} 个用多少根？摆 n 个呢？（n 为正整数）`,`${(size-1)*n+1} 根，${size-1}n + 1 根`,`第一个用 ${size} 根，以后每个只增加 ${size-1} 根。摆 n 个共用 ${size} + ${size-1}(n − 1) = ${size-1}n + 1 根。代入 n = ${n} 验算。`)
   }break;
   case 19:{
    const n=k+d,t=2+s%5;
    return calc(`−${k}.25 + ${t}又1/${d} + (−${u}.75) − (−${n}又${d-1}/${d})`,signed(t+n-k-u),`两个负小数的和是 −${k+u+1}。减负数等于加正数，两个带分数相加正好是 ${t+n+1}。合计 ${signed(t+n-k-u)}。`)
   }
   case 20:{
    const n=d+k;
    return calc(`${n} ÷ (−1/${d}) − ${k}² × (−2)³`,signed(8*k*k-n*d),`除以负分数就是乘它的倒数，前一项为 −${n*d}。后一项为 ${k*k} × (−8) = −${8*k*k}。再把减号和负号一起处理。`)
   }
   case 22:{
    const n=2+s%16,v=[6,3,4][mode],ans=(3-12/v)*n;
    return calc(`(−${12*n}) × (5/6 − 1 + 1/${v} − 1/12)`,signed(ans),`用分配律，每一项都乘 −${12*n}。原式 = −${10*n} + ${12*n} − ${12*n/v} + ${n} = ${signed(ans)}。`)
   }
   case 23:{
    const v=-u*(k+2)-2*(d-1);
    return word(`先化简，再求值。${k}a − [${d}b − 2(a + b)] − b，其中 a = −${u}，b = 2。`,`${k+2}a − ${d===2?'':d-1}b，${signed(v)}`,`中括号前是减号，去掉括号得 ${k}a − ${d}b + 2a + 2b − b。按字母合并，再代入，得 ${k+2} × (−${u}) − ${d-1} × 2 = ${signed(v)}。`)
   }
   case 24:{
    const {w,h,d,x}=gapGivens(24,s),big=w*h/2,remain=big-d*h/2,area=remain+d*x/2;
    const lead=`如图，长方形 ABCD 中，AB = ${w}，BC = ${h}。点 E 在 AB 上，EB = ${d}，点 F 在 BC 上，FC = ${mode===1?x:'x'}。`;
    const exp=`${remain} + ${d/2}x`,why=`三角形 ABC 的面积是 ${big}。右上角三角形 EBF 的高是 ${h} − ${mode===1?x:'x'}，面积为 ${d} × (${h} − ${mode===1?x:'x'}) ÷ 2。`;
    return word(lead+(mode===1?'求 BF 的长和阴影四边形 AEFC 的面积。':`用含 x 的式子表示阴影四边形 AEFC 的面积，并求 x = ${x} 时的面积。`),mode===1?`BF = ${h-x}，面积为 ${area}`:`${exp}，代入得 ${area}`,why+(mode===1?`相减得 ${big} − ${big-area} = ${area}。`:`相减并化简得 ${exp}，代入 x = ${x} 得 ${area}。`),{figure:fig24(w,h,d,x)})
   }
   case 25:{
    const b=18+s%21,delta=[k,-(u+.5),d+.5,-(k+1),mode===1?3:-2];
    const v=delta.slice(0,4).reduce((v,d)=>v+d,b),last=v+delta[4];
    const row=delta.map(z=>(z>0?'+':'')+signed(z)).join('、');
    return word(`某商品上周五的单价为 ${b} 元，周末价格不变。本周一至周五，每天比前一天的单价变化依次为 ${row} 元。正数表示上涨。求本周四和周五的单价。`,`周四 ${v} 元，周五 ${last} 元`,`周四只算前四次变化。${b} + ${k} − ${u+.5} + ${d+.5} − ${k+1} = ${v}。周五再${delta[4]>0?'加 3':'减 2'}，得到 ${last} 元。`)
   }
  }
  const card=cardFor(id,s);
  let q=card.q,why=card.why;
  if(id===21)q=q.replace(/\((\d+) \+ 1\/2\)/,'($1又1/2)').replace(/^计算 /,'').replace('以两个大项之间的加号为界，分别算出前一项、后一项，再求和。','分别计算前后两项，再求和。');
  if(id===12)q=q.replace(/^计算 /,'');
  if(id===15)why=why.replace('两个绝对值都不小于 0，和为 0，说明绝对值里的两个式子都等于 0。','两个非负数相加得 0，它们只能都是 0。').replace('。代入得','，代入得');
  if(id===17&&mode===1)q=q.replace('步道长多少米？','一共有几个间隔？步道长多少米？');
  const choices=card.choices;
  if(id===6&&choices){
   const key=card.answers[0];
   const format=v=>v.replace(' ÷ ','/');
   for(let j=0;j<choices.length;j++)choices[j]=format(choices[j]);
   card.answers[0]=format(key)
  }
  let answer=choices?'ABCD'[choices.indexOf(card.answers[0])]+'　'+card.answers[0]:card.answers.map((v,j)=>(card.fields.length>1?card.fields[j]+'　':'')+signed(v)).join('，');
  if(id===6&&!choices)answer+=mode===1?' 辆':' 层';
  if(id===10)answer+=mode===1?' 分钟':' 小时';
  if(id===15)answer='x = '+signed(card.answers[0])+'，y = '+signed(card.answers[1])+'，原式 = '+signed(card.answers[2]);
  if(id===26)answer=mode===1?'位置 '+signed(card.answers[0])+'，总路程 '+card.answers[1]+' 米':'A 表示 '+signed(card.answers[0])+'，路程 '+card.answers[1]+' 千米，用油 '+card.answers[2]+' 升';
  if(id===1){q=q.replaceAll('t','a');answer=answer.replaceAll('t','a');why=why.replaceAll('t','a');for(let j=0;j<choices.length;j++)choices[j]=choices[j].replaceAll('t','a')}
  const type=choices?0:[10,17].includes(id)?1:[12,15,21].includes(id)?2:3;
  const extra={choices};
  if(id===18){
   const {a,b}=gapGivens(id,s);
   if(mode!==1)extra.axis=axis(a,b);
  }
  return item(type,q,answer,why,extra)
 }

 const minutes={6:15,12:35,18:50};
 const choices=[...Array(27)].map((_,i)=>i+1);
 function code(rows){
  let n=2166136261;
  for(const ch of JSON.stringify(rows))n=Math.imul(n^ch.charCodeAt(0),16777619);
  return (n>>>0).toString(36).toUpperCase().padStart(7,'0')
 }
 function valid(p){
  return !!p&&Array.isArray(p.rows)&&[6,12,18].includes(p.rows.length)&&p.rows.every(x=>Array.isArray(x)&&x.length===2&&Number.isInteger(x[0])&&x[0]>=1&&x[0]<=27&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<1000000)&&
   typeof p.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&p.code===code(p.rows)&&(p.missed===null||Array.isArray(p.missed)&&new Set(p.missed).size===p.missed.length&&p.missed.every(j=>Number.isInteger(j)&&j>=0&&j<p.rows.length)&&Number.isSafeInteger(p.graded)&&p.graded>0)
 }
 const history=()=>Array.isArray(state.papers)?state.papers.filter(valid):[];
 const points=(p,missed=p.missed)=>100-missed.reduce((t,k)=>t+scores[p.rows.length][k],0);
 function profile(){
  const saved=history().filter(x=>x.missed!==null).sort((a,b)=>a.graded-b.graded);
  return choices.map(i=>{
   let errors=0,unresolved=0,help=0,passed=0;
   function series(list){
    if(!list?.length)return;
    const last=list.at(-1);
    errors+=list.filter(x=>!x.ok).length;
    if(!last.ok)unresolved++;
    else if(last.help||last.hint)help++;
    else passed++
   }
   const rec=state[paperKey]?.data?.[i]?.parts;
   for(const a of Object.values(rec||{}))series(a.tries);
   for(const id of new Set(rqs(i).map((_,j)=>basicKey(i,j))))for(let k=0;k<3;k++)series(basicTries(id,k));
   for(const a of Object.values(state.gaps?.[i]||{}))series(a.tries);
   const reel=state.reel?.[i];series(reel?.a?.tries);series(reel?.b?.tries);
   if(reel?.checks&&handTopics[i])series(reel.checks.map(t=>({ok:hpClass(i,t).every(Boolean)})));
   series(listFor(i));series((state.mixes||[]).flat().filter(a=>a.id===i));
   series(related(i).reverse().map(a=>({ok:a.links[i]==='hit'})));
   const old=errors,tests=[];
   for(const p of saved){
    const marks=p.rows.flatMap(([id],j)=>id===i?[!p.missed.includes(j)]:[]);
    if(marks.length){tests.push(marks.every(Boolean));errors+=marks.filter(v=>!v).length}
   }
   const paperMiss=tests.at(-1)===false,corrected=tests.at(-1)===true;
   const priority=paperMiss?500:unresolved?400:old&&!corrected?300:help&&!corrected?200:errors?120:spread.includes(i)?(passed||corrected?35:90):0;
   const reason=paperMiss?'纸卷有错':unresolved?('待订正 · 错 '+errors+' 次'):old&&!corrected?'订正后复测':help&&!corrected?'用过提示':corrected?'纸卷已对':errors?'曾错 '+errors+' 次':passed?'已有练习':i===26?'空白待核':spread.includes(i)?'月考圈题':i===27?'仅自选':'可加练';
   return {i,weight:priority+Math.min(70,errors*6),reason,hot:priority>=200,errors}
  }).sort((a,b)=>b.weight-a.weight||spread.indexOf(a.i)-spread.indexOf(b.i)||a.i-b.i)
 }
 // Prefer the next unmastered topics. Repeat persistent mistakes ahead of ordinary review.
 function recommend(info,n){
  const pool=info.filter(t=>t.i!==27&&(t.weight||spread.includes(t.i)));
  const urgent=pool.filter(t=>t.hot),plain=pool.filter(t=>!t.hot);
  const ids=urgent.map(t=>t.i);
  if(!ids.length&&n===6&&plain.every(t=>t.weight===90))return [6,16,17,18,21,24];
  if(ids.length<n)ids.push(...urgent.filter(t=>t.errors>1||t.reason==='纸卷有错').map(t=>t.i));
  if(ids.length<n)ids.push(...plain.map(t=>t.i));
  return ids.slice(0,n)
 }
 const starter={1:3,6:9,10:6,12:6,15:6,16:3,17:0,18:5,21:8,24:9,25:7,26:5};
 const keyOf=q=>q.q+'|'+(q.choices||[]).slice().sort().join(',');
 function create(ids,count,version,avoid=[]){
  if(!ids.length)return null;
  const recent=new Set(avoid.map(([i,s])=>keyOf(question(i,s))));
  const used=new Set(),items=[],runs={};
  for(let j=0;j<count;j++){
   const id=ids[j%ids.length],m=runs[id]||0;
   runs[id]=m+1;
   const seed=(starter[id]??id)+version*7+m*5;
   let chosen;
   for(let z=0;z<600;z++){
    const q=question(id,(seed+z)%1000000),key=keyOf(q);
    if(used.has(key)||z<240&&recent.has(key))continue;
    chosen=q;used.add(key);break
   }
   if(!chosen)throw Error('No unique variant for '+id);
   items.push(chosen)
  }
  const order=i=>spread.includes(i)?spread.indexOf(i):i;
  items.sort((a,b)=>a.type-b.type||order(a.id)-order(b.id));
  const rows=items.map(q=>[q.id,q.s]);
  return {rows,code:code(rows),date:day(),missed:null}
 }
 function reportLine(){
  const done=history().filter(p=>p.missed!==null).sort((a,b)=>b.graded-a.graded);
  if(!done.length)return '';
  const last=done[0],topics=[...new Set(last.missed.map(j=>last.rows[j][0]))];
  return `<p class="ex-report">已批改 ${done.length} 套纸卷　·　最近一套 ${last.code}　·　估分 ${points(last)} / 100<br>${topics.length?'错题对应的月考考点　'+topics.map(i=>`<a href="#paper/${i}">第 ${i} 题 · ${labels[i]}</a>`).join('　'):'这套卷全部答对，隔几天可再换一套复测。'}</p>`
 }
 function renderQuestion(q,j,weight,key,sectionTitle){
  const math=t=>sheetMath.html(String(t)),no=j+1;
  const label=`<b class="ex-no">${no}.</b>`;
  const heading=sectionTitle?`<div class="ex-section">${sectionTitle}</div>`:'';
  const meta=`<span class="ex-pt">${weight} 分</span>`;
  if(key)return `<section class="ex-cell ex-solution">${heading}<div class="ex-content">${label}<div class="ex-txt"><div class="ex-from">对应月考第 ${q.id} 题　·　${labels[q.id]}</div><div class="ex-result">${math(q.answer)}</div><div class="ex-why">${math(q.why)}</div></div>${meta}</div></section>`;
  const opts=q.choices?`<div class="ex-options ${q.choices.some(c=>c.length>15||/[\u4e00-\u9fff]{5}/.test(c))?'ex-long':''}">${q.choices.map((s,l)=>`<div><b>${'ABCD'[l]}.</b> ${math(s)}</div>`).join('')}</div>`:'';
  const space=q.type===1&&!q.inline?'<div class="ex-blank"></div>':'';
  return `<section class="ex-cell ex-kind${q.type}">${heading}<div class="ex-content">${label}<div class="ex-txt">${q.figure||''}<div class="ex-body">${q.q.split('□').map(math).join('<span class="ex-box" aria-label="填空"></span>')}${q.choices?'（　　　）':''}</div>${opts}${q.axis||''}${space}</div>${meta}</div></section>`
 }
 function paperHTML(p,key=false){
  const topics=p.rows.map(row=>question(...row)),types=[...new Set(topics.map(q=>q.type))];
  const prefix=key?'参考答案与解析':'数学易错题专项卷';
  const rows=topics.map((q,j)=>{
   const title=!key&&topics[j-1]?.type!==q.type?'一二三四'[types.indexOf(q.type)]+'、'+section[q.type]+(q.type===2?'　<span>写出必要的计算过程</span>':''):'';
   return renderQuestion(q,j,scores[topics.length][j],key,title)
  });
  const num=rows.length;
  const pages=[];
  for(let n=0;n<num;n+=6){
   const first=n===0;
   pages.push(`<article class="ex-page ${key?'ex-key':''}">
    <div class="ex-kicker"><b>知新　/　上海预初数学</b><span>六年级第一学期　·　12 月月考复习</span><span>卷号　${p.code}</span></div>
    <div class="ex-title"><strong>${prefix}</strong>${!key&&first?'<div>姓名 <i></i>　日期 <i></i>　得分 <i></i></div>':`<small>第 ${n+1} 至 ${n+6} 题</small>`}</div>
    <div class="ex-sub">${key?'按题号核对，等值且符合题意的其他写法也可得分。':'全卷 '+num+' 题　　满分 100 分　　建议用时 '+minutes[num]+' 分钟　　请独立完成，分数要约到最简。'}</div>
    <div class="ex-items">${rows.slice(n,n+6).join('')}</div>
    <div class="ex-bottom"><span>${key?'家长用卷　·　建议先让孩子说说自己的思路':'学生用卷　·　请检查符号、括号和单位'}</span><span>第 ${n/6+1} 页　/　共 ${num/6} 页</span></div>
   </article>`)
  }
  return pages.join('')
 }

 // Measure typeset cards in the real print font before pagination. The page break
 // stays outside the question, diagram and writing area, even on single-topic sets.
 function layout(stack,p,key){
  stack.innerHTML=paperHTML(p,key);
  const first=stack.firstElementChild,template=first.cloneNode(true);
  const cells=[...stack.querySelectorAll('.ex-cell')],list=first.querySelector('.ex-items');
  const cap=list.clientHeight-18;
  stack.classList.add('ex-measuring');
  const heights=cells.map(c=>Math.ceil(c.getBoundingClientRect().height)+1);
  stack.classList.remove('ex-measuring');
  const n=cells.length,dp=[];
  dp[n]={pages:0,cost:0};
  for(let i=n-1;i>=0;i--){
   let h=0;
   for(let j=i+1;j<=n&&j<=i+(key?6:8);j++){
    h+=heights[j-1];
    if(j>i+1&&h>cap)break;
    const pages=dp[j].pages+1,cost=dp[j].cost+(cap-h)**2;
    if(!dp[i]||pages<dp[i].pages||pages===dp[i].pages&&cost<dp[i].cost)dp[i]={pages,cost,j};
   }
  }
  stack.replaceChildren();
  for(let i=0;i<n;i=dp[i].j){
   const j=dp[i].j,page=template.cloneNode(true);
   if(i)page.querySelector('.ex-title').lastElementChild.outerHTML=`<small>第 ${i+1} 至 ${j} 题</small>`;
   else if(key)page.querySelector('.ex-title small').textContent='第 1 至 '+j+' 题';
   page.querySelector('.ex-bottom').lastElementChild.textContent='第 '+(stack.childElementCount+1)+' 页　/　共 '+dp[0].pages+' 页';
   page.querySelector('.ex-items').replaceChildren(...cells.slice(i,j));stack.append(page)
  }
 }

 function open(sample=false){
  if(document.querySelector('.ex-dialog[open]'))return;
  paperReader.pause();bcSession?.pause();stop(false);stopGapVoice();
  const modal=document.createElement('dialog'),stack=document.createElement('div');
  stack.className='ex-stack';stack.setAttribute('aria-hidden','true');
  modal.className='ex-dialog';modal.setAttribute('aria-labelledby','ex-heading');
  const btn=(id,txt,cls='',attr='')=>`<button type="button" data-ex="${id}" class="${cls}" ${attr}>${txt}</button>`;
  let data=profile(),size=12,mode='auto',manual=[],batch=history().length,doc=null,keys=false,at=0,zoom=false,view='make',marks=new Set(),notice='';
  const selected=()=>mode==='auto'?recommend(data,size):mode==='marked'?spread:manual;
  const el=k=>modal.querySelector('.ex-'+k);
  function choose(){
   const ids=selected(),old=doc?.rows||history().at(-1)?.rows||[];
   doc=create(ids,size,batch,old);
   const past=history().find(v=>v.code===doc?.code);
   if(past)doc=past;
   at=0;keys=false;notice=''
  }
  function remember(p=doc){
   const saved=history(),ix=saved.findIndex(v=>v.code===p.code);
   if(ix<0)saved.push(p);else saved[ix]=p;
   state.papers=saved;
   return save()
  }
  function scale(){
   const win=el('window'),holder=el('holder'),sheet=holder?.firstElementChild;
   if(!sheet)return;
   const factor=zoom?Math.max(1,(win.clientWidth-36)/sheet.offsetWidth):Math.min(1.5,(win.clientWidth-26)/sheet.offsetWidth,(win.clientHeight-24)/sheet.offsetHeight);
   holder.style.width=sheet.offsetWidth*factor+'px';holder.style.height=sheet.offsetHeight*factor+'px';
   sheet.style.transform='scale('+factor+')'
  }
  function page(){
   if(!doc)return;
   const n=stack.childElementCount;
   at=Math.max(0,Math.min(n-1,at));el('holder').replaceChildren(stack.children[at].cloneNode(true));
   el('window').classList.toggle('ex-zoom',zoom);
   el('window').scrollTo(0,0);
   el('folio').textContent=(at+1)+' / '+n;
   el('prev').disabled=!at;el('next').disabled=at===n-1;scale()
  }
  const segment=(id,text,on)=>btn(id,text,on?'is-picked':'','aria-pressed="'+on+'"');
  function options(){
   const ids=selected(),set=new Set(ids.slice(0,size)),urgent=data.filter(a=>a.hot).length;
   const explanation=mode==='auto'?(urgent?'优先练纸卷错题、待订正和反复出错的考点，再用月考重点补足。':'暂无待订正记录，先按月考圈题安排练习。'):mode==='marked'?'根据月考的 12 个重点考点出新题，第 27 题仅供自选。':'按原题号选择考点。题量多于考点时，同一考点会换问法。';
   const order=mode==='manual'?choices:data.filter(z=>set.has(z.i)).map(z=>z.i);
   return `<div class="ex-panel">
   <div class="ex-label">选题依据</div>
   <div class="ex-seg">${segment('auto','智能推荐',mode==='auto')+segment('marked','月考圈题',mode==='marked')+segment('manual','自选考点',mode==='manual')}</div>
   <p class="ex-note">${explanation}</p>
   <div class="ex-label">题量 <span>满分 100 分　·　建议 ${minutes[size]} 分钟</span></div>
   <div class="ex-seg">${[6,12,18].map(n=>segment('size'+n,n+' 题',size===n)).join('')}</div>
   <div class="ex-label ex-topics">${mode==='manual'?'已选 '+set.size+' 个考点':'本卷覆盖 '+set.size+' 个考点'}${mode==='manual'?btn('clear','清空','ex-link'):btn('manual','调整考点 '+ico('next'),'ex-link')}</div>
   <div class="ex-list" aria-label="月考考点">${order.map(i=>{
    const info=data.find(z=>z.i===i),active=set.has(i),n=doc?.rows.filter(row=>row[0]===i).length||0;
    return `<label class="ex-row">${mode==='manual'?`<input type="checkbox" data-topic="${i}" ${active?'checked':set.size>=18?'disabled':''}>`:''}<b>${i}</b><span>${labels[i]}</span><small class="${info.hot?'ex-needs':''}">${info.reason}${n>1?' · '+n+' 题':''}</small></label>`
   }).join('')}</div>
   <div class="ex-ops">${btn('shuffle',ico('refresh')+'换一套','',doc?'':'disabled')+btn('save',ico('book')+'保存本卷','',doc?'':'disabled')}</div></div>`
  }
  function shelf(){
   const all=history().slice().reverse();
   return `<div class="ex-panel"><div class="ex-label">已存试卷<span>${all.length} 套</span></div><p class="ex-note">用页眉上的卷号找到原卷。打印和保存的试卷都在当前浏览器，批改后可按错题再出一套。</p>
   <div class="ex-list">${all.map(p=>btn('load'+p.code,`<span><b>卷号　${p.code}</b><small>${p.date}　·　${p.rows.length} 题</small></span><span>${p.missed?points(p)+' 分':'待批改'} ${ico('next')}</span>`,'ex-history '+(p.code===doc?.code?'ex-cur':''))).join('')||'<p class="ex-note">还没有保存的试卷。</p>'}</div>
   ${doc?btn('mark','录入或修改错题','ex-main'):btn('make','去出卷','ex-main')}</div>`
  }
  function grade(){
   return `<div class="ex-panel"><div class="ex-label">勾选做错的题 <span>卷号 ${doc.code}</span></div>
    <p class="ex-note">未勾选的题按答对计算，错题扣整题分。记录只用于家庭复习，不改动月考成绩。</p>
    <div class="ex-list">${doc.rows.map(([id],j)=>`<label class="ex-row"><input type="checkbox" data-miss="${j}" ${marks.has(j)?'checked':''}><b>${j+1}</b><span>${labels[id]}</span><small>${scores[doc.rows.length][j]} 分</small></label>`).join('')}</div>
    <div class="ex-label ex-amount"></div><div class="ex-ops">${btn('shelf','返回')+btn('record','保存批改','ex-main')}</div>
    ${doc.missed?.length?btn('retry','只用本卷错题再出卷 '+ico('arrow'),'ex-link'):''}</div>`
  }
  function totals(){if(el('amount'))el('amount').textContent='错 '+marks.size+' 题　·　估分 '+points(doc,Array.from(marks))+' 分'}
  const observer=new ResizeObserver(scale);
  function draw(keep=false,focus=''){
   observer.disconnect();
   const scroll=keep?el('list')?.scrollTop||0:0;
   const count=history().length;
   modal.innerHTML=`<div class="ex-bar"><h2 id="ex-heading">${ico('file')}易错题出卷</h2>
    ${segment('make','选题出卷',view==='make')+segment('shelf','我的试卷'+(count?'（'+count+'）':''),view!=='make')}
    ${btn('close',ico('close'),'ex-x','aria-label="关闭出卷"')}</div>
    <div class="ex-columns">${view==='make'?options():view==='grade'?grade():shelf()}
    <section class="ex-preview"><div class="ex-tools">${doc?`<div class="ex-seg">${segment('student','学生卷',!keys)+segment('answers','答案与解析',keys)}</div>
     <span>${doc.rows.length} 题　·　A4 纵向</span>${btn('zoom',ico('wide')+(zoom?'整页':'放大'),'ex-link')}`:''}</div>
    <div class="ex-window">${doc?'<div class="ex-holder"></div>':'<p>请先选择要练习的考点。</p>'}</div>
    <div class="ex-tools ex-low">${doc?btn('prev',ico('prev'),'ex-prev','aria-label="上一页"')+'<b class="ex-folio"></b>'+btn('next',ico('next'),'ex-next','aria-label="下一页"'):''}
     <span role="status" class="ex-msg">${notice||(!doc?'':keys?'只打印答案页':'不含答案，可另存为 PDF')}</span>
     ${btn('print',ico('print')+(keys?'打印解析卷':'打印学生卷'),'ex-main',doc?'':'disabled')}</div>
    </section></div>`;
   el('list').scrollTop=scroll;totals();
   if(doc)layout(stack,doc,keys);else stack.replaceChildren();page();observer.observe(el('window'));
   if(focus)modal.querySelector(focus)?.focus({preventScroll:true})
  }
  function message(t){notice=t;el('msg').textContent=t}
  function rememberPrint(){
   if(doc){const ok=remember();message(ok?'已存入“我的试卷”':'暂时无法保存，请保留本页')}
  }
  modal.onchange=e=>{
   const f=e.target;
   if(f.hasAttribute('data-topic')){
    const id=+f.dataset.topic;
    manual=f.checked?[...manual,id]:manual.filter(x=>x!==id);
    if(manual.length>size)size+=6;
    choose();draw(true,'[data-topic="'+id+'"]')
   }else if(f.hasAttribute('data-miss')){
    const j=+f.dataset.miss;if(f.checked)marks.add(j);else marks.delete(j);totals();const retry=modal.querySelector('[data-ex=retry]');if(retry)retry.hidden=true
   }
  };
  modal.onclick=e=>{
   const t=e.target.closest('[data-ex]');if(!t||t.disabled)return;
   const a=t.dataset.ex;notice='';
   if(a==='close'){modal.close();return}
   if(a==='prev'||a==='next'){at+=a==='prev'?-1:1;page();return}
   if(a==='print'){rememberPrint();window.print();return}
   if(a==='student'||a==='answers'){keys=a==='answers';at=0}
   else if(a==='zoom')zoom=!zoom;
   else if(a==='shelf'||a==='save'){
    if(a==='save'){const ok=remember();notice=ok?'本卷已保存':'暂时无法保存，请保留本页'}
    const all=history();if(!all.some(p=>p.code===doc?.code)){doc=all.at(-1)||null;at=0}
    keys=false;view='shelf'
   }else if(a.startsWith('load')){
    doc=history().find(p=>p.code===a.slice(4));keys=false;at=0
   }else if(a==='mark'){
    view='grade';keys=true;marks=new Set(doc.missed||[]);at=0
   }else if(a==='record'){
    doc={...doc,missed:[...marks].sort((a,b)=>a-b),graded:Date.now()};
    const ok=remember();notice=ok?'批改已保存，下次推荐会参考本卷':'暂时无法保存，请保留本页';data=profile()
   }else{
    if(a==='retry'){
     manual=[...new Set(doc.missed.map(k=>doc.rows[k][0]))];size=manual.length<=6?6:manual.length<=12?12:18;
     mode='manual';batch++
    }else if(a==='make'){
     if(view==='make')return;
     mode='auto';data=profile();batch=history().length
    }else if(a==='manual'){if(mode!=='manual')manual=[...new Set(selected().slice(0,size))];mode='manual'}
    else if(a==='auto'||a==='marked')mode=a;
    else if(a==='clear')manual=[];
    else if(a.startsWith('size')){
     const n=+a.slice(4);
     if(mode==='manual'&&manual.length>n){message('请先将考点减少到 '+n+' 个以内');return}
     size=n
    }else if(a==='shuffle')batch++;
    view='make';choose()
   }
   draw(a==='student'||a==='answers'||a==='zoom'||a==='record','[data-ex="'+a+'"]')
  };
  function close(){modal.close()}
  modal.onclose=()=>{
   observer.disconnect();window.removeEventListener('beforeprint',rememberPrint);window.removeEventListener('hashchange',close);
   modal.remove();stack.remove();document.body.classList.remove('ex-open');

   if(['#report','#overview','#log'].includes(location.hash))render()
  };

  if(sample){
   mode='marked';batch=0;
   doc=create(spread,12,0);
   doc=history().find(v=>v.code===doc.code)||doc
  }else choose();
  document.body.append(modal,stack);modal.showModal();document.body.classList.add('ex-open');
  window.addEventListener('beforeprint',rememberPrint);window.addEventListener('hashchange',close);draw()
 }
 const launch=()=>`<button class="btn ex-launch" data-ex-open type="button">${ico('print')}易错题出卷</button>`;
 document.addEventListener('click',e=>{if(e.target.closest('[data-ex-open]'))open()});
 return {open,launch,reportLine,valid,history,profile,question,create,paperHTML,recommend,points}
})();
