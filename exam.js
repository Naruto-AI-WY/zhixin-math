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
 // Keep every earlier worksheet seed stable. New gap contexts use mode 1.
 const gapStart=2000002,gapCount=240,recallStart=3000000;
 const gapSeed=(i,s)=>i===17&&s>=gapStart&&s<gapStart+3*gapCount&&s%3===1;
 const recallSeed=s=>s>=recallStart&&s<recallStart+1000000;
 function gapQuestion(s){
  const index=(s-gapStart)/3,n=7+Math.floor(index/4)%15,d=2+Math.floor(index/60);
  const [marks,unit,path]=[
   ['体育课上，老师从起跑线到终点线沿直线摆了','个标志桶','跑道这一段'],
   ['走廊一侧，从这头到那头挂了','面彩旗','这条走廊'],
   ['花园一条直路的一侧，从路头到路尾种了','棵树','这条直路'],
   ['沿一段笔直的围栏，从头到尾立了','根柱子','这段围栏']
  ][index%4];
  const q=`${marks} ${n} ${unit}，两端各有一${unit}。相邻两${unit}相距 ${d} 米。一共有几个间隔？${path}长多少米？`;
  return {id:17,s,type:1,q,answer:`${n-1} 个间隔，${d*(n-1)} 米`,
   why:`先画两${unit}，中间只有一个间隔。每添一${unit}，多一个间隔。共 ${n} − 1 = ${n-1} 个间隔，长 ${n-1} × ${d} = ${d*(n-1)}（米）。`}
 }
 function question(id,s){
  if(gapSeed(id,s))return gapQuestion(s);
  if(recallSeed(s))return {...question(id,s-recallStart),s};
  if(s>=1000000)return guidedQuestion(id,s);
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
  if(id===1&&s===10)q='每盒有 m 支笔，买 6 盒另加 2 支。表示总支数的代数式是';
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

 // Reserve a separate range for the six guided items. Earlier papers use seeds below one million.
 const guidedRows=[[17,1000002],[18,1000004],[21,1000002],[24,1000002],[25,1000002],[26,1000002]];
 function guidedQuestion(id,s){
  const make=(title,stem,parts,ask,check,figure='')=>({
   id,s,type:3,title,stem,parts,ask,check,figure,
   q:stem+' '+parts.map((a,j)=>'（'+(j+1)+'）'+a[0]).join('　'),
   answer:parts.map(a=>a[1]).join('，'),why:check
  });
  if(s>=1000005)return transferQuestion(id,make);
  switch(id){
   case 17:return make('小棒拼长排','用同样长的小棒摆一排正方形，每边一根。每添一个正方形，只与前一个共用一条边。',
    [['要摆 10 个正方形，摆好第一个后还要添几次？','10 − 1 = 9（次）','added'],
     ['摆 10 个正方形一共需要多少根小棒？','第一格用 4 根，之后每次添 3 根。4 + 3 × 9 = 31（根）。','shared'],
     ['摆 n 个正方形需要多少根？用含 n 的式子表示，n 为正整数。','4 + 3(n − 1) = 3n + 1（根）。','rule']],
    '只摆 1 个时，你的式子算出几根？','把 n = 1 代回，应该是 4 根。如果写成 4 + 3n，就把第一格多算了一次。',
    '<svg class="xf-stick" viewBox="0 0 146 61" role="img" aria-label="三个正方形排成一排，共用的边各画一次"><path d="M4 10H124V50H4Z M44 10V50 M84 10V50" stroke="#254943" stroke-width="2.3" fill="none"/><path d="M130 31H145" stroke="#254943" stroke-width="2" stroke-dasharray="2 4"/></svg>');
   case 18:return make('数轴上的距离','数轴上，点 A 表示 −5，点 B 表示 3。点 P 到 A、B 的距离之和为 8，且 P 表示整数。',
    [['A、B 两点之间的距离是多少？','3 − (−5) = 8。','span'],
     ['P 表示的数最小是多少？最大是多少？','最小是 −5，最大是 3。P 在两点之间或端点上时，两段距离刚好拼成 8。','ends'],
     ['在数轴上标出所有符合条件的点 P，一共有几个？','从 −5 到 3，共 8 个间隔。连起点也要数，8 + 1 = 9（个）。','dots']],
    '把 P 放在 −6 处，距离和比 8 多几格？','移出左端点 1 格，两段距离各增加 1 格，距离和是 10。端点本身符合条件。',axis(-5,3));
   case 21:return make('分数与乘方','分步计算 (−7/12 + 1/3) × (−4²) + (2又1/2) ÷ (−5/6)。',
    [['先计算第一个括号里的和。','−7/12 + 1/3 = −7/12 + 4/12 = −1/4。','common'],
     ['写出 −4² 的值，再算出前一项的乘积。','−4² = −16，所以 (−1/4) × (−16) = 4。','square'],
     ['算出后一项的商，再求整个算式的值。','把除法转成乘法，5/2 × (−6/5) = −3。最后 4 + (−3) = 1。','divide']],
    '如果把 −4² 换成 (−4)²，前一项会变成多少？','括号把负号也放进了底数，(−4)² = 16。前一项会变成 −4。');
   case 24:return make('从空白求阴影','长方形 ABCD 中，AB = 14，BC = 8。点 E 在 AB 上，EB = 4。点 F 在 BC 上，FC = x。',
    [['用含 x 的式子表示 BF 的长。','整条 BC 分成 BF 和 FC 两段，所以 BF = 8 − x。','height'],
     ['用含 x 的式子表示阴影四边形 AEFC 的面积。','三角形 ABC 的面积为 14 × 8 ÷ 2 = 56。减去三角形 EBF 的面积，得 56 − 4 × (8 − x) ÷ 2 = 40 + 2x。','areaRule'],
     ['当 x = 3 时，阴影面积是多少？','代入得 40 + 2 × 3 = 46。','plug']],
    '把 F 往上移，阴影会变大还是变小？','FC 变长时，空白小三角形变小，阴影变大。式子中 x 前面的系数应为正。',fig24(14,8,4,3));
   case 25:return make('回收站的记录','上周五放学时，回收站有 30 千克废纸，周末没有变化。本周一至周五每天的质量变化依次为 +4.5、−3、+2.5、−5、+2 千克。增加记为正。',
    [['周二的记录 −3 表示什么？','周二比周一减少了 3 千克。','meaning'],
     ['周四放学时有多少千克废纸？','算到第四次变化。30 + 4.5 − 3 + 2.5 − 5 = 29（千克）。','until'],
     ['周五放学时有多少千克？比上周五增加或减少多少千克？','29 + 2 = 31（千克）。31 − 30 = 1（千克），比上周五增加 1 千克。','change']],
    '周五增加了 2 千克，为什么整周只增加 1 千克？','一次变化和全周变化的起点不同。周五比周四多 2 千克，周四比上周五少 1 千克。');
   case 26:return make('快递员回站','快递员从站点 O 出发，沿一条直路先向东骑 3 千米，再向东骑 5 千米，接着向西骑 12 千米到 A，最后直接回站。以 O 为原点，向东为正，1 千米为一个单位长度。',
    [['A 对应什么数？在站点的哪一侧？','3 + 5 − 12 = −4，A 在站点以西 4 千米处。','position'],
     ['从 A 回站还要骑多远？全程一共骑了多少千米？','回站还要骑 4 千米。全程是 3 + 5 + 12 + 4 = 24（千米）。','return'],
     ['摩托车每千米耗油 0.04 升，全程需要多少升汽油？','24 × 0.04 = 0.96（升）。','fuel']],
    '回到原点时，位置与里程表的读数各发生了什么变化？','位置回到 0，里程表增加 24 千米。向西走的 12 千米和最后回站的 4 千米都要算。');
  }
 }
 function guidedText(q,only=null){
  const m=t=>sheetMath.html(t);
  return `<div class="ex-txt xf-given">${q.id===18?'':q.figure}<div class="ex-body">${m(q.stem)}</div>${q.id===18?q.figure:''}
   <div class="xf-parts">${q.parts.map(([t],i)=>only&&!only.includes(i)?'':`<div><b>（${i+1}）</b><span>${m(t)}</span></div>`).join('')}</div></div>`
 }
 function guidedCell(q,j,weight,key){
  const m=t=>sheetMath.html(t);
  const body=key?`<div class="xf-parts">${q.parts.map(([t,a],i)=>`<div><b>（${i+1}）</b><span>${m(a)}</span><small class="xd-weight">${partWeights[j][i]} 分</small></div>`).join('')}</div>
    <div class="xp-ask"><b>问孩子</b>${m(q.ask)}</div><div class="xf-check">${m(q.check)}</div>`:guidedText(q);
  return `<section class="ex-cell xf-cell${q.id===21?' xf-calc':''} ${key?'ex-solution':''}"><div class="xf-heading"><b>${j+1}.　${q.title}</b>${key?`<span class="ex-from">对应月考第 ${q.id} 题</span>`:''}<span class="ex-pt">${weight} 分</span></div>${body}</section>`
 }


 // Each option describes one observable step on the printed page. A parent may
 // leave it unset. A retest must actually ask for that step to count.
 const focusSteps={
  quantity:['用字母表示数量','1','找一找，哪个量重复了好几次？哪个量只加一次？'],
  equality:['区分代数式和等式','1','遮住等号和右边的数，剩下的部分还表示数量吗？'],
  seats:['补齐空位','6','想象把空位全补上。加的是人数还是组数？'],
  left:['扣除剩下的人','6','站在车外的人，要不要算进已经开走的车里？'],
  minutes:['小时换成分钟','10','先找一小时有多少分钟，再想一份占几分钟。'],
  hours:['分钟换成小时','10','把这段时间放在一个钟面上，它占整圈的几分之几？'],
  reduce:['约成最简分数','21c','不改变分数大小，分子分母还能同时除以几？'],
  pairs:['把两种因数配对','12c','从两堆因数里各拿一个，先算一对的积。'],
  parity:['判断积的正负','12c','两个负号可以配一对。最后还会剩一个负号吗？'],
  zero:['绝对值的和为零','15','如果两段路一共是零米，每一段能比零长吗？'],
  replace:['代入负数','15b','把每个字母换成相应的数，负数先用括号括起来。'],
  outer:['绝对值外的负号','16','先求竖线里面的数到零的距离，再看竖线外的符号。'],
  compare:['比较两个负数','16','分数通分后，哪个数离零近？它在数轴的哪一边？'],
  added:['数还要添几次','17','第一格已经摆好了，再数从第二格到最后一格的次数。'],
  shared:['共用边只算一次','17','用手遮住已经摆好的图形，看看新图形还缺几根。'],
  rule:['写出含 n 的式子','17','第一格单独算。摆 n 格，要再添几次？把 n 换成 1 试试。'],
  gaps:['数间隔','17','先画两根柱子。两端都有柱子时，中间有几段？'],
  length:['用间隔数求总长','17','先数有几段，再乘每一段的长度。'],
  span:['跨过零求距离','18','以零为分界，把左边和右边的格数拼起来。'],
  ends:['判断端点能不能取','18b','点 P 就站在 A 上时，两段距离分别是多少？'],
  dots:['数整数点','18b','在起点先画一个点。每向右走一格，增加几个点？'],
  outside:['辨认多走的来回','18','超过端点的那一段，去时经过几次，回来又经过几次？'],
  common:['分数通分','12','把每一块都切成同样大，分子和分母要怎样一起变？'],
  square:['平方与负号','12b','指数 2 写在数字后还是右括号后？用笔圈出底数。'],
  divide:['除以负分数','21b','哪个数是除数？取倒数时，正负号要不要保留？'],
  sum:['合并前后两项','21c','先看两项的符号，再把它们换成同样大的分数单位。'],
  height:['找出小三角形的高','24','沿着 BC 从上往下走。上半段 BF 和下半段 FC 合起来是多少？'],
  cut:['减去空白三角形','24b','先描出大三角形。右上角少了一块，它的底和高分别是哪两段？'],
  areaRule:['用 x 表示阴影面积','24b','先把大三角形补完整，再减去空白小三角形。哪个长度会随 x 变化？'],
  plug:['把数代回面积公式','24b','把式子中的 x 换成给定的数，再按运算顺序算。'],
  meaning:['判断变化的方向','11','把增加看成存进来，减少看成取出去。符号表示哪个方向？'],
  until:['只算到指定日期','25','先遮住问题所问日期之后的记录，再从起始数往后算。'],
  change:['从前一天接着算','25','今天的变化要接在哪一天的结果上？最后和最初比一比。'],
  position:['判断方向和位置','26','向东为正，每次移动都从上一次停下来的地方出发。'],
  return:['补上回程算总路程','26c','把去程和回程一段一段画出来。最后一站离起点还差多远？'],
  fuel:['用全程计算耗油量','26d','每千米消耗这么多升，行驶了几千米，就要把它加几次？']
 };
 function focusOptions([i,s]){
  const m=s%3;
  switch(i){
   case 1:return m===1?['quantity']:['equality'];
   case 6:return m===1?['left']:['seats'];
   case 10:return m===1?['minutes']:['hours','reduce'];
   case 12:return ['pairs','parity'];
   case 15:return ['zero','replace'];
   case 16:return ['outer','compare'];
   case 17:return m===1?['gaps','length']:m===0?['added','shared','rule']:['added','shared'];
   case 18:return m===1?['span','outside']:m===0?['span','ends']:['span','ends','dots'];
   case 21:return ['common','square','divide','sum'];
   case 24:return m===1?['height','cut']:['height','cut','areaRule','plug'];
   case 25:return ['meaning','until','change'];
   case 26:return m===1?['position','return']:['position','return','fuel'];
   default:return []
  }
 }
 function partFor(q,key){
  return q.parts?.findIndex(p=>p[2]===({cut:'areaRule',sum:'divide'}[key]||key))??-1
 }
 function focusSelect(row,j,value){
  const options=focusOptions(row);
  if(!options.length)return '';
  const guided=row[1]>=1000000&&row[1]<gapStart?question(...row):null;
  return `<label class="xf-select">先卡在哪一步<select data-focus-step="${j}" aria-label="第 ${j+1} 题卡在哪一步">
    <option value="">不确定，先看整题</option>${options.map(k=>{
     const part=guided?partFor(guided,k):-1;
     return `<option value="${k}" ${value===k?'selected':''}>${part<0?'':'（'+(part+1)+'）'}${focusSteps[k][0]}</option>`
    }).join('')}</select></label>`
 }
 function validFocus(p){
  const f=p.focus;
  return f===undefined||!!f&&typeof f==='object'&&!Array.isArray(f)&&Object.entries(f).every(([j,v])=>
   String(+j)===j&&reviewItems(p).includes(+j)&&focusOptions(p.rows[j]).includes(v))
 }
 function focusProbe(row,turn,key){
  if(!key)return probe(row,turn);
  const [id,s]=row,t=s+turn,k=3+t%6,b=2+t%5,n=4+t%8,h=7+t%4,x=2+t%3,d=2*(2+t%3);
  const make=(q,ans,why,more={})=>({q,ans:String(ans),why,tip:focusSteps[key][2],...more});
  function pick(q,right,wrong,why,more={}){
   const opts=wrong.slice(),at=t%3;opts.splice(at,0,right);
   return make(q,at,why,{opts,...more})
  }
  switch(key){
   case 'equality':return pick('下列哪一项整体是等式？',`${k}x + ${b} = ${n}`,[`${k}x + ${b}`,`x − ${n}`],'等号把左边和右边的两个量联系起来，说明它们相等。');
   case 'minutes':{
    const m=2*k+1;
    return make(`广播节目共 ${m}/4 小时，合多少分钟？`,15*m,`每份是 60 ÷ 4 = 15 分钟，${m} 份合 ${15*m} 分钟。`)
   }
   case 'reduce':return make(`把 ${k*n}/${(k+1)*n} 约成最简分数。`,`${k}/${k+1}`,`分子和分母同时除以 ${n}，得到 ${k}/${k+1}。`,{lowest:true});
   case 'pairs':return make(`有 ${n} 张写着 0.25 的卡片和 ${n} 张写着 −${4*b} 的卡片。各取一张相乘，每对的积是多少？`,-b,`0.25 是四分之一，−${4*b} ÷ 4 = −${b}。`);
   case 'parity':return pick(`${n} 个负数和 ${k} 个正数相乘，积是什么数？`,n%2?'负数':'正数',[n%2?'正数':'负数','零'],`有 ${n} 个负因数，${n%2?'两两配对后还剩一个，积为负':'正好两两配对，积为正'}。`);
   case 'zero':return make(`若 |x + ${k}| + |y − ${n}| = 0，x 等于多少？`,-k,`两个绝对值都不能小于零，所以 x + ${k} = 0，得到 x = −${k}。`);
   case 'replace':return make(`当 x = −${k}，y = ${n} 时，求 y − x − 1/2 的值。`,`${2*(n+k)-1}/2`,`${n} − (−${k}) − 1/2 = ${n+k} − 1/2 = ${2*(n+k)-1}/2。`);
   case 'outer':return make(`求 −|−${k}又1/${b}| 的值。`,`−${k*b+1}/${b}`,`竖线里的数到零的距离是 ${k}又1/${b}，再添上外面的负号，得到 −${k}又1/${b}。`);
   case 'added':return make(`把 ${n} 张小方桌拼成一排。第一张已放好，还需要再拼几次？`,n-1,`每次只拼一张，剩下 ${n} − 1 = ${n-1} 张。`);
   case 'shared':return make(`用小棒摆一排正方形，每边一根。后添的 ${n} 个正方形各共用一条边，仅这 ${n} 个一共要新添多少根？`,3*n,`已有的边不用再摆。每次添 4 − 1 = 3 根，共添 3 × ${n} = ${3*n} 根。`);
   case 'rule':{
    const v=3+t%4;
    return pick(`沿直线铺 n 块装饰板。第一块用 ${v} 个扣子，以后每块新用 ${v-1} 个。共用多少个？`,`${v} + ${v-1}(n − 1)`,[`${v} + ${v-1}n`,`${v}n`],`第一块已经铺好，再铺 n − 1 块。用 n = 2 验算，正好需要 ${2*v-1} 个。`)
   }
   case 'gaps':return make(`走廊一边从头到尾装了 ${n} 盏灯，两端各有一盏。相邻的灯之间共有几段？`,n-1,`第一盏灯处还没有间隔。再放 ${n-1} 盏，就有 ${n-1} 个间隔。`);
   case 'span':return make(`数轴上两点分别表示 −${k} 和 ${b}。它们相距几个单位长度？`,k+b,`从 −${k} 走到 0，再到 ${b}，共 ${k} + ${b} = ${k+b} 格。`,{figure:axis(-k,b)});
   case 'ends':return pick(`点 P 到 −${k} 和 ${b} 的距离之和为 ${k+b}。两个端点中，哪些可以作为 P 的位置？`,'两个端点都可以',['两个端点都不可以',`只有 −${k} 可以`],`点落在任一端，一段长为 0，另一段长 ${k+b}，加起来符合条件。`);
   case 'dots':return make(`从 −${k} 到 ${b}，包含两端，一共有几个整数？`,k+b+1,`左边 ${k} 个负整数，右边 ${b} 个正整数，还有 0，共 ${k+b+1} 个。`,{figure:axis(-k,b)});
   case 'outside':return make(`家到学校直线距离 ${n} 千米。沿直路走过学校，到书店再折回学校，全程 ${n+2*b} 千米。书店离学校几千米？`,b,`比直达多 ${2*b} 千米，正好是学校到书店的一个来回。单程 ${2*b} ÷ 2 = ${b} 千米。`);
   case 'common':return make(`先通分再计算 −${k+1}/${2*k} + 1/2。`,`−1/${2*k}`,`把 1/2 写成 ${k}/${2*k}，分子相加是 −${k+1} + ${k} = −1，结果是 −1/${2*k}。`);
   case 'square':return make(`只算这一步，${t%2?'(−'+k+')²':'−'+k+'²'} 等于多少？`,(t%2?1:-1)*k*k,t%2?`负号在括号里，(−${k}) × (−${k}) = ${k*k}。`:`平方只作用在 ${k} 上，先算 ${k} × ${k}，再添负号，得到 −${k*k}。`);
   case 'divide':return make(`计算 (${b}又1/2) ÷ (−${2*b+1}/${2*b+2})。`,-b-1,`把带分数化成假分数，再乘以除数的倒数，${2*b+1}/2 × (−${2*b+2}/${2*b+1}) = −${b+1}。`);
   case 'sum':return make(`两项分别是 ${n} 和 −${2*b+1}/2，求它们的和。`,signed(2*n-2*b-1)+'/2',`把 ${n} 写成 ${2*n}/2，分子相减是 ${2*n} − ${2*b+1} = ${signed(2*n-2*b-1)}。分母仍是 2。`);
   case 'height':return make(`图中 BC = ${h}，FC = ${x}。以 EB 为底时，三角形 EBF 的高是多少？`,h-x,`与 EB 垂直的边是 BF。整条 BC 减去 FC，得到 ${h} − ${x} = ${h-x}。`,{figure:fig24(14,h,d,x)});
   case 'areaRule':{
    const w=16,a=(w-d)*h/2,c=d/2;
    return pick(`如图，AB = ${w}，BC = ${h}，EB = ${d}，FC = x。哪个式子表示长方形中的阴影面积？`,`${a} + ${c}x`,[`${a} − ${c}x`,`${8*h} − ${c}x`],`从大三角形中减去空白，得到 ${8*h} − ${c}(${h} − x) = ${a} + ${c}x。`,{figure:fig24(w,h,d,x)})
   }
   case 'plug':return make(`已知阴影面积 S = ${3*k} + ${b}x。当 x = ${x} 时，S 是多少？`,3*k+b*x,`${3*k} + ${b} × ${x} = ${3*k+b*x}。先算乘法，再加固定部分。`);
   case 'meaning':return make(`增加记为正。水桶里的水比昨天少 ${k}.5 升，今天的变化量用哪个数表示？`,-k-.5,`水量减少，记作 −${k}.5 升。负号表示减少的方向。`);
   case 'change':return make(`周四放学时书架上有 ${20+k} 本书，周五借出 ${n} 本，归还 ${b} 本。周五放学时有几本？`,20+k-n+b,`从周四的本数接着算。借出要减，归还要加，${20+k} − ${n} + ${b} = ${20+k-n+b}。`);
   case 'position':return make(`从 0 出发，向东为正。先向东走 ${k} 米，再向西走 ${k+b} 米。最后停在数轴上的哪个数？`,-b,`向西要减，${k} − ${k+b} = −${b}，停在原点以西 ${b} 米处。`);
   case 'return':return make(`快递员已经骑了 ${2*k+b} 千米，现在位于车站以西 ${b} 千米处。直接回车站，全程共骑几千米？`,2*(k+b),`车站在东面，回去还要骑 ${b} 千米。总长为 ${2*k+b} + ${b} = ${2*(k+b)} 千米。`);
   case 'fuel':return make(`摩托车去程 ${k} 千米，原路返回。每千米耗油 0.0${b} 升，来回共用几升？`,2*k*b/100,`先算全程 ${k} × 2 = ${2*k} 千米。用油 ${2*k} × 0.0${b} = ${2*k*b/100} 升。`);
   default:return probe(row,turn)
  }
 }


 function focusHint(row,turn,key,value,q){
  if(!key||['quantity','seats','left','hours','compare','length','cut','until'].includes(key))return probeHint(row,turn,value,q);
  const t=row[1]+turn,k=3+t%6,b=2+t%5,n=4+t%8,h=7+t%4,x=2+t%3;
  const equal=a=>exactNumber(value,String(a));
  if(key==='rule')return q.opts[+value].includes('+')?'第一个已经单独算了。把 n 换成 1，后面还应该再加扣子吗？':'第一块和后来的每一块，用的扣子一样多吗？画两块试一试。';
  if(key==='ends')return '让点 P 站在左端点，左边的距离是 0，右边那一段有多长？换到右端点，距离和会改变吗？';
  if(key==='areaRule')return q.opts[+value].startsWith(String(8*h))?'你用的是 FC。沿着图上右边那条竖线找一找，空白三角形的高从 B 到哪里？':'让点 F 往上移。x 变大，空白变小，阴影应该变大还是变小？再检查 x 前的符号。';
  if(key==='divide'&&equal(b+1))return '算出的大小对了。除数是负数，把分子和分母交换时，负号还在吗？';
  if(key==='shared'&&equal(4*n))return '每个新正方形都有一条现成的边。用手指遮住它，数一数还要添几根。';
  if(key==='common'&&equal(1+'/'+(2*k)))return '分母已经相同了。负的那一项和正的那一项，哪个离零更远？结果应该怎样写符号？';
  if(key==='position'&&equal(b))return '你找到了离原点的距离。再看是向东走得多，还是向西走得多，最后停在零的哪一边？';
  if(key==='fuel'&&equal(k*b/100))return '你算出了单程用油量。再找一找，回来的油算进去了吗？';
  if(key==='return'&&equal(2*k+b))return '这是已经走过的路。从现在的位置到车站，还要走多少千米？';
  if(key==='height'&&equal(x)&&h-x!==x)return '你填的是 FC。三角形在右上角，和底边垂直的那一段从 B 开始。';
  if(key==='square'&&equal(-q.ans))return '乘出的大小对了。看指数左边紧挨着的是数字还是右括号，这决定了负号要不要乘两次。';
  if(key==='dots'&&equal(k+b))return '这是格子的数量。第一格的左端还有一个整数点，别漏了。';
  if(key==='gaps'&&equal(n))return '用两盏灯试试，中间有几段？再加一盏，就多出几段？';
  if(key==='added'&&equal(n))return '第一张桌子已经放好了。从第二张开始，还要放几张？';
  if(key==='change'&&equal(b-n))return '你算出了这一天的变化量。把它加到起始本数上，才是现在的本数。';
  return q.tip
 }
 function focusFilms(row,key){
  const all=filmsFor(row);
  return key?[...new Set([focusSteps[key][1],...all])]:all
 }
 function focusLog(p,j,tag=p.focus?.[j]){
  return (p.rechecks?.[j]||[]).filter(a=>a.step===tag)
 }
 function validLog(row,log,recompute){
  if(!Array.isArray(log))return false;
  const next=new Map();
  for(const a of log){
   if(!a||a.step!==undefined&&!focusOptions(row).includes(a.step)||a.turn!==(next.get(a.step)??0)||
    !Number.isSafeInteger(a.at)||a.at<=0||typeof a.ok!=='boolean'||typeof a.value!=='string'||!a.value.length||a.value.length>48)return false;
   if(recompute&&verdict(focusProbe(row,a.turn,a.step),a.value).ok!==a.ok)return false;
   next.set(a.step,a.turn+Number(a.ok))
  }
  return true
 }



 // C and D have matching skills. The fixed seeds keep previous C paper numbers stable.
 const transferRows=guidedRows.map(([id,s])=>[id,s+3]);
 const partWeights=[[3,4,5],[4,5,5],[4,6,6],[4,8,6],[4,8,8],[6,8,6]];
 const sameRows=(a,b)=>a.length===b.length&&a.every(([id,s],j)=>id===b[j][0]&&s===b[j][1]);
 const guidedLetter=p=>sameRows(p.rows,guidedRows)?'C':sameRows(p.rows,transferRows)?'D':'';
 const isGuided=p=>!!guidedLetter(p);
 function transferQuestion(id,make){
  switch(id){
   case 17:return make('小棒搭蜂巢','用小棒搭一排六边形蜂巢，每边一根。每添一格，只和前一格共用一条边。',
    [['搭好第一格后，还要添几次才能搭成 7 格？','第一格已搭好，还要添 7 − 1 = 6（次）。','added'],
     ['每添一格要用几根新小棒？搭成 7 格一共要用几根？','每次有一条现成的边，只添 6 − 1 = 5（根）。共用 6 + 5 × 6 = 36（根）。','shared'],
     ['搭成 n 格需要多少根小棒？用含 n 的式子表示，n 为正整数。','除第一格外再添 n − 1 格，共用 6 + 5(n − 1) = 5n + 1（根）。','rule']],
    '有人写成 6n。只搭两格时，他多算了哪一根？','两格只有 11 根。写成 6n 会把共用边算两次，搭 n 格时要从 6n 中减去 n − 1。',
    '<svg class="xf-stick" viewBox="0 0 146 60" role="img" aria-label="三个六边形共用相邻竖边"><path d="M4 17L24 5 44 17 64 5 84 17 104 5 124 17V41L104 53 84 41 64 53 44 41 24 53 4 41Z M44 17V41 M84 17V41" stroke="#254943" stroke-width="2" fill="none"/><path d="M130 29H145" stroke="#254943" stroke-width="2" stroke-dasharray="2 4"/></svg>');
   case 18:return make('直路上的补给点','一条直路上，甲、乙两站在数轴上的位置分别是 −4 和 6，每格 1 千米。补给点 P 在整数刻度上，到两站的距离之和是 10 千米。',
    [['甲、乙两站相距多少千米？','从 −4 到 0 有 4 格，从 0 到 6 有 6 格。相距 4 + 6 = 10（千米）。','span'],
     ['P 最靠左和最靠右时，分别在哪个刻度？','分别在 −4 和 6。P 在任一站上，到本站的距离为 0，到另一站的距离为 10 千米。','ends'],
     ['在数轴上标出所有可选位置。共有几个？','两站之间和两端都符合。10 个间隔有 10 + 1 = 11（个）整数点。','dots']],
    '如果规定补给点不能和车站重合，还剩几个位置？','去掉两个端点，剩下 11 − 2 = 9（个）。别漏掉 0 所在的位置。',axis(-4,6));
   case 21:return make('括号里的负号','分步计算 (−7/10 + 1/2) × (−5)² + (1又1/2) ÷ (−3/8)。',
    [['先算第一个括号里的和。','−7/10 + 1/2 = −7/10 + 5/10 = −1/5。','common'],
     ['写出 (−5)² 的值，再算出前一项的乘积。','(−5)² = 25，前一项为 (−1/5) × 25 = −5。','square'],
     ['求后一项的商，再写出整个算式的值。','把除法改成乘法，3/2 × (−8/3) = −4。原式 = −5 + (−4) = −9。','divide']],
    '把 (−5)² 换成 −5²，整个算式的值会怎样变化？','此时只把 5 平方，再添负号，得到 −25。前一项变成 5，整个算式变为 5 − 4 = 1。');
   case 24:return make('给海报上色','长方形海报 ABCD 的长 AB 为 16 厘米，宽 BC 为 9 厘米。E 在 AB 上，EB = 6 厘米。F 在 BC 上，FC = x 厘米。阴影部分需要上色。',
    [['用含 x 的式子表示 BF 的长。','BF 与 FC 拼成 BC，所以 BF 的长为 (9 − x) 厘米。','height'],
     ['用含 x 的式子表示上色部分的面积。','三角形 ABC 的面积为 16 × 9 ÷ 2 = 72（平方厘米）。减去三角形 EBF 的面积，得到 72 − 6 × (9 − x) ÷ 2 = 45 + 3x（平方厘米）。','areaRule'],
     ['当 x = 4 时，上色部分有多少平方厘米？','代入得 45 + 3 × 4 = 57（平方厘米）。','plug']],
    '如果 F 从现在的位置再上移 1 厘米，上色面积增加多少？','空白三角形的底仍是 6 厘米，高少了 1 厘米。上色面积增加 6 × 1 ÷ 2 = 3（平方厘米）。',fig24(16,9,6,4));
   case 25:return make('水箱里的水','周一早上水箱里有 42 升水。周一至周五每天水量的变化依次为 +3.5、−4、+2.5、−1.5、−3 升。加水记为正。',
    [['周四的记录 −1.5 表示什么？','周四的水量减少了 1.5 升。','meaning'],
     ['周三结束时，水箱里有多少升水？','周三结束时只算前三天，42 + 3.5 − 4 + 2.5 = 44（升）。','until'],
     ['周五结束时有多少升水？与周一早上相比，水量怎样变化？','44 − 1.5 − 3 = 39.5（升）。39.5 − 42 = −2.5（升），水量减少了 2.5 升。','change']],
    '把五天的变化先合在一起，能不能验算最后的水量？','可以。五天合计变化为 −2.5 升，42 − 2.5 = 39.5（升）。起始水量只需加一次。');
   case 26:return make('送餐员的路线','送餐员从餐厅 O 出发，沿直路先向西骑 6 千米，再向东骑 14 千米，又向西骑 3 千米到达 B，最后直接回餐厅。以 O 为原点，向东为正，1 千米为一个单位长度。',
    [['B 对应什么数？在餐厅的哪一侧？','−6 + 14 − 3 = 5，B 在餐厅以东 5 千米处。','position'],
     ['从 B 回餐厅要向哪个方向骑多少千米？全程有多远？','还要向西骑 5 千米。全程共骑 6 + 14 + 3 + 5 = 28（千米）。','return'],
     ['摩托车每千米耗油 0.03 升，出发时有 0.9 升油。全程耗油多少？够用吗？','28 × 0.03 = 0.84（升）。0.84 < 0.9，所以够用，还剩 0.9 − 0.84 = 0.06（升）。','fuel']],
    '最后一段向西，为什么算路程要加 5？','方向决定位置变化的正负，里程表记录走过的长度。回到餐厅时位置是 0，里程表增加了 28 千米。');
  }
 }


 // One saved grade per paper. Unfinished entries never count as independent answers.
 const meanings={pass:'独立对',help:'提示后对',miss:'做错'};
 const partKey=(p,t)=>question(...p.rows[Math.floor(t/3)]).parts[t%3][2];
 const partLabel=t=>(Math.floor(t/3)+1)+'（'+(t%3+1)+'）';
 const partNo=(p,t)=>p.partMarks?Math.floor(t/3):t;
 const taskLabel=(p,t)=>p.partMarks?partLabel(t):String(t+1);
 const taskKey=(p,t)=>p.partMarks?partKey(p,t):p.focus?.[t];
 const taskHelp=(p,t)=>p.partMarks?p.partMarks[t]==='help':p.helped?.includes(t);
 const taskUnit=p=>p.partMarks?' 小问':' 题';
 const partSummary=marks=>{
  const count=s=>marks.filter(v=>v===s).length;
  const score=marks.reduce((v,s,t)=>v+(s==='miss'||!s?0:partWeights[Math.floor(t/3)][t%3]),0);
  return {score,pass:count('pass'),help:count('help'),miss:count('miss'),left:count(null)}
 };
 function tasksAt(p,j){
  if(!p.partMarks)return [j];
  return [3*j,3*j+1,3*j+2].filter(t=>p.partMarks[t]!=='pass')
 }
 function reviewTasks(p){return reviewItems(p).flatMap(j=>tasksAt(p,j))}
 function stepsAt(p,j){return tasksAt(p,j).map(t=>taskKey(p,t)).filter(Boolean)}
 function covers(row,keys){
  return !keys||[keys].flat().every(k=>focusOptions(row).includes(k))
 }
 function partGrade(p,marks){
  const missed=[],helped=[],focus={};
  for(let j=0;j<p.rows.length;j++){
   const v=marks.slice(3*j,3*j+3);
   const first=v.includes('miss')?v.indexOf('miss'):v.indexOf('help');
   if(first<0)continue;
   (v[first]==='miss'?missed:helped).push(j);
   focus[j]=partKey(p,3*j+first)
  }
  return {partMarks:[...marks],missed,helped,focus}
 }
 function validParts(p){
  const good=(v,draft)=>Array.isArray(v)&&v.length===18&&Array.from(v).every(k=>draft&&k===null||typeof k==='string'&&Object.hasOwn(meanings,k));
  if(p.partDraft!==undefined&&(!isGuided(p)||!p.partDraft||!good(p.partDraft.marks,true)||!storedPaperDate(p.partDraft.taken)))return false;
  if(p.partMarks===undefined)return true;
  if(!isGuided(p)||!good(p.partMarks,false)||!p.taken)return false;
  const g=partGrade(p,p.partMarks);
  return ['missed','helped'].every(k=>JSON.stringify(g[k])===JSON.stringify(p[k]))&&
   Object.entries(g.focus).every(([j,k])=>p.focus?.[j]===k)
 }
 function partInitial(p){
  const marks=p.partDraft?.marks||p.partMarks;
  if(marks)return marks.slice();
  // Only carry over explicitly identified mistakes, never guess unmarked subanswers.
  const fresh=Array(18).fill(null);
  for(const j of reviewItems(p)){
   const k=partFor(question(...p.rows[j]),p.focus?.[j]);
   if(k>=0)fresh[3*j+k]=p.missed.includes(j)?'miss':'help'
  }
  return fresh
 }
 function finishParts(p,marks,date){
  const next={...p,...partGrade(p,marks),taken:date,graded:p.graded||Date.now()};
  delete next.partDraft;
  next.rechecks=Object.fromEntries(Object.entries(p.rechecks||{}).filter(([j])=>reviewItems(next).includes(+j)));
  return next
 }
 function compareParts(p,papers=history()){
  if(!p.partMarks||!usablePaperGrade(p))return null;
  const other=papers.find(v=>v.code!==p.code&&v.partMarks&&usablePaperGrade(v));
  if(!other)return null;
  const [before,after]=[p,other].sort((a,b)=>taken(a).localeCompare(taken(b))||a.graded-b.graded||a.code.localeCompare(b.code));
  const improved=[],still=[],newly=[];
  before.partMarks.forEach((old,t)=>{
   const ok=after.partMarks[t]==='pass';
   if(old==='pass'){if(!ok)newly.push(t)}
   else (ok?improved:still).push(t)
  });
  return {before,after,improved,still,newly}
 }
 function stepsReport(p){
  const s=partSummary(p.partMarks);
  return `独立对 ${s.pass} / 18　提示后对 ${s.help}　做错 ${s.miss}${s.left?'　待批 '+s.left:''}`
 }
 function reviewDetails(p){
  const steps=reviewTasks(p).filter(t=>taskKey(p,t)).map(t=>'第 '+taskLabel(p,t)+' 题 · '+focusSteps[taskKey(p,t)][0]);
  return steps.length?'<br>本卷需练的步骤　'+steps.join('　'):''
 }


 function partEditor(p,d,btn){
  const m=t=>sheetMath.html(t),j=d.j,q=question(...p.rows[j]),letter=guidedLetter(p);
  const s=partSummary(d.marks),n=18-s.left,all=!s.left;
  const status=v=>v==='pass'?'✓':v==='miss'?'×':v==='help'?'提':'–';
  const links=p.rows.map((r,i)=>{
   const v=d.marks.slice(i*3,i*3+3);
   const tag=v.map(a=>`<i class="xd-${a||'none'}">${status(a)}</i>`).join('');
   return btn('partGo'+i,`<b>${i+1}</b><span>${question(...r).title}</span>${tag}`,'xd-link',`aria-label="第 ${i+1} 题，${v.map(a=>meanings[a]||'待批').join('，')}" aria-current="${i===j}"`)
  }).join('');
  const rows=q.parts.map(([text,answer,key],i)=>{
   const t=j*3+i,sel=d.marks[t];
   return `<div class="xd-item"><div>
    <div class="xd-prompt"><b>（${i+1}）</b><span>${m(text)}</span><small>${partWeights[j][i]} 分</small></div>
    <div class="xd-solution">${m(answer)}</div>
   </div><div class="xd-options" role="group" aria-label="第 ${partLabel(t)} 题">
     ${Object.entries(meanings).map(([k,v])=>btn('partSet'+t+'-'+k,v,'xd-'+k,`aria-label="第 ${partLabel(t)} 题${v}" aria-pressed="${sel===k}"`)).join('')}
   </div></div>`
  }).join('');
  return `<div class="ex-bar xr-bar xd-bar"><h2 id="ex-heading">${ico('book')}逐小问批改</h2>
   ${btn('shelf',ico('prev')+'我的试卷')}<span>${letter} 卷　·　${p.code}</span>
   <label class="xd-date">作答日期 <input data-parts-date type="date" min="1000-01-01" max="${day()}" value="${d.taken}" required></label>
   ${btn('close',ico('close'),'ex-x','aria-label="关闭批改"')}</div>
   <div class="xd-grid">
    <aside class="xd-left">
     <div class="ex-label">已批 ${n} / 18 <span>${all?'估分 '+s.score+' / 100':'还有 '+s.left+' 小问'}</span></div>
     <progress aria-label="批改进度" value="${n}" max="18"></progress>
     <div class="xd-totals"><span>独立对 <b>${s.pass}</b></span><span>提示后对 <b>${s.help}</b></span><span>做错 <b>${s.miss}</b></span></div>
     <nav aria-label="按大题切换">${links}</nav>
     <p class="xd-note">提示后对保留小问分，单独安排复测。再次点击已选项可撤销。${p.missed&&!p.partMarks?'只带入原来标出的步骤，确认后再保存。':''}</p>
     <div class="xd-save-line"><div class="xd-save" role="status">${d.note}</div>${p.partDraft?btn('partDiscard','放弃暂存','ex-link'):''}</div>
     ${btn('partCommit',all?'保存批改，查看结果':'批完 18 小问后保存','ex-main',all?'':'disabled')}
    </aside>
    <section class="xd-main">
     <div class="xd-heading"><h3>${j+1}.　${q.title}</h3><span>对应月考第 ${q.id} 题　·　${scores[6][j]} 分</span></div>
     <div class="xd-given">${q.id===18?'':q.figure}${m(q.stem)}${q.id===18?q.figure:''}</div>
     <div class="xd-items">${rows}</div>
     <div class="xd-footer">${btn('partGo'+(j-1),ico('prev')+'上一题','',j?'':'disabled')+btn('partPass','本题未批小问都独立对','ex-link',d.marks.slice(3*j,3*j+3).includes(null)?'':'disabled')+btn('partNext',(all?'下一题':'下一道待批题')+ico('next'),'',!all&&s.left===d.marks.slice(j*3,j*3+3).filter(v=>v===null).length?'disabled':'')}</div>
    </section>
   </div>`
 }
 function partResults(p,btn){
  const pair=compareParts(p),left=pair?.before,right=pair?.after||p,letter=guidedLetter(right);
  const s=partSummary(right.partMarks),questionCount=reviewTasks(right).length;
  const tag=k=>`<span class="xd-badge xd-${k}">${meanings[k]}</span>`;
  const rows=right.rows.map((r,j)=>{
   const q=question(...r);
   return `<div class="xd-band"><div><b>${j+1}.　${labels[q.id]}</b><small>月考第 ${q.id} 题</small></div>${q.parts.map(([,a,k],i)=>{
    const t=j*3+i,mark=right.partMarks[t],prior=left?.partMarks[t],flag=mark!=='pass';
    const text=`<b>${focusSteps[k][0]}</b><span>${left?tag(prior)+ico('next'):''}${tag(mark)}${flag?'<em>订正 '+ico('next')+'</em>':''}</span>`;
    return flag?btn('partCheck'+t,text,'xd-box',`aria-label="订正${letter} 卷第 ${partLabel(t)} 题，${focusSteps[k][0]}"`):`<div class="xd-box">${text}</div>`
   }).join('')}</div>`
  }).join('');
  const lead=pair?`<h3>${guidedLetter(left)} 卷 ${md(taken(left))}　→　${letter} 卷 ${md(taken(right))}</h3><span>转为独立对 <b>${pair.improved.length}</b>　仍需巩固 <b>${pair.still.length}</b>　新发现 <b>${pair.newly.length}</b></span>`:`<h3>${letter} 卷　·　批改结果</h3><span>${md(taken(right))}　${stepsReport(right)}</span>`;
  const alt=letter==='C'?'transfer':'guided';
  return `<div class="ex-bar xr-bar xd-bar"><h2 id="ex-heading">${ico('book')}${pair?'两卷对照':'小问记录'}</h2>
    ${btn('shelf',ico('prev')+'我的试卷')}<span>${pair?'按相同步骤对照':'卷号 '+p.code}</span>${(pair?btn('partEditC','修改 C 卷','xr-print')+btn('partEditD','修改 D 卷'):btn('parts','修改 '+guidedLetter(p)+' 卷批改','xr-print'))+btn('close',ico('close'),'ex-x','aria-label="关闭结果"')}</div>
    <div class="xd-summary"><div class="xd-heading">${lead}<strong>${letter} 卷估分 ${s.score} / 100</strong></div>
    <div class="xd-table">${rows}</div>
    <div class="xd-bottom"><p>${pair?letter+' 卷独立对 '+s.pass+' / 18。按作答日期排序，同日按首次批改顺序。':'两张卷子都逐小问批改后，可以逐项对照。'}${questionCount?'点「订正」查看对应步骤。':'下次换一道新题检验理解。'}</p>
     ${pair?btn('schedule','纸卷复测'):btn(alt,'打开 '+(letter==='C'?'D 卷复测':'C 卷练习'))}
     ${questionCount?btn('partTry',ico('file')+'按薄弱步骤出卷'):''}
     ${questionCount?btn('partStart',ico('play')+'订正 '+letter+' 卷 · '+questionCount+' 小问','ex-main'):pair?btn('make','再出一套','ex-main'):btn('schedule','查看复测安排','ex-main')}
    </div></div>`
 }


 // Keep the original mark separate from a child's attempts on a fresh example.
 // Each probe asks for one checkable step, even when the printed question has several parts.
 function probe([id,s],turn){
  const t=s+turn,k=3+t%7,h=2+t%5,d=2+t%4,n=4+t%9,mode=s%3;
  const ask=(q,ans,tip,why,extra={})=>({q,ans:String(ans),tip,why,...extra});
  const pick=(q,list,answer,tip,why)=>{
   const j=t%list.length,opts=list.slice(j).concat(list.slice(0,j));
   return ask(q,opts.indexOf(answer),tip,why,{opts})
  };
  switch(id){
   case 1:{
    const a=`${k}x + ${h}`;
    return pick(`每袋有 x 枚徽章，买 ${k} 袋，另送 ${h} 枚。哪个代数式表示总枚数？`,[a,`${k}(x + ${h})`,a+' = 30'],a,'赠品一共送几次？题目有没有给出总数？',`每袋的 x 重复 ${k} 次。赠品只加一次，所以用 ${a} 表示。`)
   }
   case 2:{
    const neg=t%2===0,expr=neg?`−|−${h}|`:`|−${h}|`;
    return ask(`在 0、−${k}、${expr}、−(−${n}) 中，有几个非负数？`,neg?2:3,'先算绝对值，再看它外面还有没有负号。零也要算进去。',`${expr} = ${signed(neg?-h:h)}，−(−${n}) = ${n}。非负数有 0、${neg?'':h+'、'}${n}。`)
   }
   case 3:return ask(`一个数与 −${k}/${k+1} 的乘积是 1，求这个数。`,`−${k+1}/${k}`,'两个负数相乘才会得到正数。想想分子、分母怎样约掉。',`互为倒数的两个数相乘得 1，所以分子、分母交换位置，负号保留。`);
   case 4:return ask(`每段丝带长 ${h}又1/${k} 米。把总长度写成 ax 米，x 是段数。系数 a 等于几？`,`${h*k+1}/${k}`,'把每一整米都拆成分母那么多小份。',`整米有 ${h} × ${k} 份，再加 1 份，系数是 ${h*k+1}/${k}。`);
   case 5:return ask(`${k} 箱饮料，每箱 ${k} 排，每排 ${k} 瓶。一共多少瓶？`,k**3,'找出箱数、排数和每排瓶数这三个因数。',`${k} × ${k} × ${k} = ${k}³ = ${k**3}。`);
   case 6:{
    const rem=mode===1,room=k+2,x=Math.min(h-1,room-1),m=room*n+(rem?x:-x);
    return ask(rem?`有 ${m} 枚邮票，每页贴 ${room} 枚，最后剩下 ${x} 枚没贴。贴满了几页？`:`有 ${m} 枚邮票，每页贴 ${room} 枚。只有最后一页还空着 ${x} 格。用了几页？`,n,
     rem?'先把没有贴上去的邮票拿开，再数满页。':'假装把空格补满，页数会变吗？',
     `${rem?'只算贴好的邮票':'补齐空格后，每页一样多'}，(${m} ${rem?'−':'+'} ${x}) ÷ ${room} = ${n}（页）。`)
   }
   case 7:return ask(`数轴上两点到原点的距离都是 ${n}，其中一点是 ${n}。另一个点表示几？`,-n,'离原点一样远的两个点分居两侧。',`从 0 向左走 ${n} 格到 −${n}，向右走 ${n} 格到 ${n}。`);
   case 8:return ask(`有 ${2*k} 颗红珠和 ${5*k} 颗蓝珠，每串用的红珠数相同、蓝珠数也相同。全部用完，最多串几串？`,k,'串数必须能同时整除两种珠子的颗数。',`${2*k} = 2 × ${k}，${5*k} = 5 × ${k}。2 和 5 互质，最大公因数是 ${k}。`);
   case 9:return ask(`−${h}又1/${k} 的倒数是多少？`,`−${k}/${h*k+1}`,'相反数相加得零，倒数相乘得一。先把带分数写成假分数。',`原数为 −${h*k+1}/${k}，交换分子与分母，保留负号。`);
   case 10:{
    const m=[12,15,20,30,40,45,48,50][t%8],g=[12,15,20,30,20,15,12,10][t%8],v=(h*60+m)/g+'/'+60/g;
    return ask(`练琴 ${h} 小时 ${m} 分钟。用最简分数表示，一共多少小时？`,v,'把分钟换成小时，要看这段时间占 60 分钟的几分之几。',`一共 ${h*60+m} 分钟。每小时有 60 分钟，共 ${h*60+m}/60 = ${v} 小时。`,{lowest:true})
   }
   case 11:return ask(`把电梯上升记为正。电梯从 ${k+h+1} 楼下降 ${k} 层，这段变化记作多少层？`,-k,'题目问这次变化了几层，先辨认运动方向。',`上升为正，下降为负，所以记作 −${k} 层。`);
   case 12:{
    const m=n%5+3,neg=-(t%2+1),a=[2,4,5,10][t%4],base=a*neg;
    return ask(`计算 ${1/a}${power(m)} × (${signed(base)})${power(m)}。`,neg**m,'各取一个因数配成一对，再数一共有多少对负数。',`每对 ${1/a} × (${signed(base)}) = ${signed(neg)}，有 ${m} 对，所以积是 (${signed(neg)})${power(m)} = ${signed(neg**m)}。`)
   }
   case 13:return ask(`若 a、b 互为相反数，c、d 互为倒数，求 ${k}(a + b) + ${n}cd。`,n,'把相反数的和、倒数的积分别换成一个数。',`a + b = 0，cd = 1，所以原式为 ${k} × 0 + ${n} × 1 = ${n}。`);
   case 14:return ask(`一个两位数的十位是 ${k}，个位是 a。若 a = ${h}，这个数是多少？`,k*10+h,'十位数字表示有几个十。',`${k} 个十和 ${h} 个一合起来是 ${k*10} + ${h} = ${k*10+h}。`);
   case 15:{
    const plus=t%2===0;
    return ask(`若 |x ${plus?'+':'−'} ${h}| + |y ${plus?'−':'+'} ${k}| = 0，求 y − x。`,plus?k+h:-k-h,'想成两段路的长度。总长为零时，每段路各有多长？',`两个绝对值都等于 0，得到 x = ${signed(plus?-h:h)}，y = ${signed(plus?k:-k)}。代入得 ${signed(plus?k:-k)} − ${wrap(plus?-h:h)} = ${signed(plus?k+h:-k-h)}。`)
   }

   case 16:{
    const b=d+1,cmp=(t+1)%3,a=cmp===0?b:d,c=cmp===2?d:cmp===0?d:b;
    const r=cmp===2?`${2*(d-1)}/${2*d}`:`${c-1}/${c}`,sign=['＜','＞','＝'][cmp];
    return ask(`选出合适的符号。　−|−${k}又${a-1}/${a}|　□　−${k}又${r}`,['＞','＜','＝'].indexOf(sign),'绝对值外还有一个负号。把两个负数标在数轴上，哪个更靠近 0？',
     (cmp===2?`${r} 约分后等于 ${d-1}/${d}。两个负数在同一点。`:`通分后，分数部分分别为 ${(a-1)*c}/${a*c} 和 ${(c-1)*a}/${a*c}。绝对值越大的负数越小。`)+`所以应填“${sign}”。`,{opts:['＞','＜','＝']})
   }
   case 17:{
    if(mode===1)return ask(`一排栅栏从第一根柱子量到最后一根，共 ${n} 根柱子。相邻柱子间隔 ${h} 米。栅栏长几米？`,(n-1)*h,'把两根柱子画出来，看看中间有几个空。',`一共有 ${n} − 1 = ${n-1} 个间隔，长 ${n-1} × ${h} = ${(n-1)*h} 米。`);
    return ask(`把 ${n} 张小方桌拼成一长排。一张桌子坐 4 人，每多拼一张增加 2 个位置。一共坐几人？`,2*n+2,'第一张桌子已摆好，数一数还要拼几次。',`先有 4 个座位，后添 ${n-1} 张桌子。4 + 2 × (${n} − 1) = ${2*n+2}（人）。`)
   }
   case 18:{
    if(mode===1)return ask(`家和学校相距 ${n} 千米。沿直路从家经车站到学校，共走 ${n+2*d} 千米。车站在学校另一侧，离学校几千米？`,d,'从学校到车站的那段路，你走了几次？',`超出的 ${2*d} 千米是往返的长度。单程是 ${2*d} ÷ 2 = ${d} 千米。`);
    return ask(`数轴上，整数点 P 到 −${k} 和 ${h} 的距离之和为 ${k+h}。有几个这样的整数点？`,k+h+1,'试着把 P 放在左端点，两段距离相加符合要求吗？',`从 −${k} 到 ${h} 正好有 ${k+h} 个间隔。两端都能取，所以有 ${k+h+1} 个整数点。`,{figure:axis(-k,h)})
   }
   case 19:return ask(`答题前有 ${n} 分，先扣 ${k} 分，又撤销一笔 ${h} 分的扣分。计算 ${n} − ${k} − (−${h})。`,n-k+h,'撤销扣分等于把那几分补回来。',`减去负数相当于加上它的相反数。${n} − ${k} + ${h} = ${signed(n-k+h)}。`);
   case 20:return ask(`求 ${n} − ${h}² × (−2) 的值。`,n+h*h*2,'先平方，再算乘法，最后处理减去一个负数。',`${h}² × (−2) = −${h*h*2}，原式为 ${n} + ${h*h*2} = ${n+h*h*2}。`);
   case 21:{
    const neg=t%2===0,exp=neg?`(−${k}²)`:`(−${k})²`,v=(neg?1:-1)*k;
    return ask(`计算 (−1/${k}) × ${exp} + (${h}又1/2) ÷ (−1/2)。`,v-2*h-1,
      '平方的 2 写在数字右上角，还是括号右上角？除以负分数时，倒数也要保留负号。',
      `${exp} = ${signed(neg?-k*k:k*k)}，前项等于 ${signed(v)}。后项为 ${2*h+1}/2 × (−2) = −${2*h+1}。相加得 ${signed(v-2*h-1)}。`)
   }
   case 22:return ask(`用分配律算 (${signed(-12*k)}) × (1/3 − 1/4 + 1/6)。`,-3*k,'括号外的负数要和里面每一项分别相乘。',`依次相乘，得到 −${4*k} + ${3*k} − ${2*k} = −${3*k}。`);
   case 23:return ask(`已知 a = −${h}，求 ${k}a − [2a − (a + ${n})] 的值。`,n-(k-1)*h,'先去掉最里面的括号。括号前是减号，里面每一项都要变号。',`中括号内化简为 a − ${n}。原式为 ${k-1}a + ${n}，代入得 ${signed(n-(k-1)*h)}。`);
   case 24:{
    const w=12+2*d,H=h+5,x=h-1+t%3,b=2*(d-1),whole=w*H/2,cut=b*(H-x)/2;
    return ask(`长方形 ABCD 中，AB = ${w}，BC = ${H}，EB = ${b}，FC = ${x}。求阴影四边形 AEFC 的面积。`,whole-cut,
      '先用手指沿着大三角形走一圈，再看看右上角的小三角形要用哪段当高。',
      `BF = ${H} − ${x} = ${H-x}。大三角形面积是 ${w} × ${H} ÷ 2 = ${whole}，再减去 ${b} × ${H-x} ÷ 2 = ${cut}，得 ${whole-cut}。`,{figure:fig24(w,H,b,x)})
   }
   case 25:{
    const start=n+17;
    return ask(`周一早晨书架上有 ${start} 本书。周一到周四每天的本数变化依次为 +${h}、−${k}、+${d}、−${n}。周三晚上还有几本？`,start+h-k+d,
     '用手遮住周四，再从周一的起始本数往后算。',`只算到周三。${start} + ${h} − ${k} + ${d} = ${start+h-k+d}（本）。`)
   }
   case 26:{
    const far=k+h;
    return ask(`送货车从仓库向东开 ${k} 千米，再向西开 ${far} 千米，最后直接回仓库。全程几千米？`,2*far,
     '先找车停在仓库的哪一侧。回去还得走多远？',`向东为正，车停在 ${k} − ${far} = −${h} 处。回仓库还要走 ${h} 千米。全程 ${k} + ${far} + ${h} = ${2*far} 千米。`)
   }
   case 27:{
    const r=t%2?3:4,a=`(−${h})`;
    return ask(`把 ${r} 个 ${a} 从左往右依次相除，结果是多少？`,(r===3?'−':'')+'1/'+h**(r-2),
      '先把左边两个相同的数相除，拿得到的结果接着除。',`${Array(r).fill(a).join(' ÷ ')} = 1${(' ÷ '+a).repeat(r-2)} = ${r===3?'−':''}1/${h**(r-2)}。`)
   }
  }
 }
 const reflectOn=['','题目让你表示一个量，还是说明两个量相等？','从零开始，哪些数都属于非负数？','答案乘回去，积能得到 1 吗？','整数部分相当于多少个分数单位？','有几个相同的因数？乘号又有几个？','题目说的是没坐上车的人，还是空出来的位置？','在原点两侧各找一次，两个点有什么关系？','怎样确认再也提不出两数共有的因数？','相反数和倒数，各能用什么运算检查？','一分钟占一小时的几分之几？怎样把小时和分钟换成同一个单位？','先规定哪个方向为正，题里走的是哪个方向？','给每个正因数配一个负因数，能配成几对？','哪两个数的和为零？哪两个数的积为一？','十位上的一个数字表示几个十？','两段距离加起来为零，每一段能大于零吗？','去掉绝对值符号后，外面的负号还在吗？哪边离零近？','先画两个，数一数中间的间隔或共用的边。','把点放在端点，再移到外面。距离和什么时候不变？','减去一个负数，在数轴上向哪边走？','先算哪一步？写出乘方的底数和指数。','平方包含负号吗？除以分数时，谁要变成倒数？','括号前的因数和括号里的每一项都乘过了吗？','用不同颜色圈出两层括号前的符号。哪些项会变号？','先描出阴影所在的大三角形。右上角空白三角形的高是哪一段？','圈出题目问的日期。每次变化是从哪个数接着算？','回到起点时位置是零，里程表也会回到零吗？','画出每个参与连除的数。它们之间一共有几个除号？'];
 function filmsFor([id,s]){
  const tracks={9:['9b','9'],12:['12c','12b'],15:['15','15b'],16:['16','12'],18:s%3===1?['18']:['18','18b'],20:['20','12b'],21:s%3===1?['12b','21b','21c']:['21','21b','21c'],23:['23','23b'],24:['24','24b'],26:s%3===1?['26c','26']:['26c','26','26d']};
  return tracks[id]||[String(id)]
 }
 function verdict(q,value){
  if(q.opts){
   if(!q.opts.some((_,j)=>String(j)===value))return {error:'先选择一个答案。'}
  }else{
   const v=sheetMath.inputNumber(value);
   if(v.error)return {error:v.error};
   if(q.lowest&&!v.lowest&&exactNumber(value,q.ans))return {ok:false,hint:sheetMath.reduceTip(v)}
  }
  return {ok:q.opts?q.ans===value:exactNumber(value,q.ans)}
 }
 function taskStatus(p,t){
  const log=focusLog(p,partNo(p,t),taskKey(p,t)),last=log.at(-1);
  if(!last)return 'new';
  if(!last.ok)return 'miss';
  return log.at(-2)?.turn===last.turn?'fixed':'first'
 }
 function reviewStatus(p,j){
  const statuses=tasksAt(p,j).map(t=>taskStatus(p,t));
  return ['miss','new','fixed','first'].find(v=>statuses.includes(v))||'new'
 }
 function reviewCount(p,status){return reviewTasks(p).filter(t=>taskStatus(p,t)===status).length}
 // Legacy papers have no rechecks. Recompute outcomes when restoring a backup.
 function checkReview(p,recompute=false){
  const notes=p.rechecks;
  if(notes===undefined)return true;
  return !!notes&&typeof notes==='object'&&!Array.isArray(notes)&&Object.entries(notes).every(([j,log])=>
   reviewItems(p).includes(+j)&&String(+j)===j&&validLog(p.rows[j],log,recompute))
 }

 // Only name a possible error when the response matches a specific calculation.
 function probeHint([id,s],turn,raw,q){
  if(q.opts&&id===1)return q.opts[+raw].includes('=')?'题目只让你表示总数。写上等号，就多说了一个没有给出的条件。':'把赠品写进括号，就会变成每袋都送一次。题目一共送几次？';
  if(id===16)return tCompare();
  const t=s+turn,k=3+t%7,h=2+t%5,d=2+t%4,n=4+t%9;
  const is=v=>exactNumber(raw,String(v));
  function tCompare(){
   const eq=q.ans==='2';
   if(eq)return '试着把右边分数的分子、分母同时除以 2。两边在数轴上会不会落在同一点？';
   if(raw==='2')return '整数部分相同，分数部分也相同吗？先把两个分数通分。';
   return '绝对值较大的那个数离零更远。两个数都在零的左边，离零远的在左边还是右边？'
  }
  if(id===6){
   const empty=s%3!==1,gap=Math.min(h-1,k+1),m=(k+2)*n+(empty?-gap:gap);
   if(is(m+'/'+(k+2)))return empty?'你直接除以每页的格数了。最后一页虽然没贴满，也占了一页。':'你把没贴的邮票也算进去了。先把它们扣掉，再除以每页的枚数。';
   if(is(n-1)&&empty)return '你可能只算了贴满的页数。最后一页已经贴了邮票，要不要也算一页？'
  }
  if(id===10&&is(h+[12,15,20,30,40,45,48,50][t%8]/100))return '把分钟直接写在小数点后，相当于把一小时分成了 100 份。钟面走一圈实际是多少分钟？';
  if([12,15,21].includes(id)&&is(-Number(q.ans)))return ({12:'积的大小对了。数一数负因数的个数，是不是每两个都能配成一对？',15:'两个数的差有方向。把 x 和 y 的值写在纸上，看看题目要的是 y 减 x，还是 x 减 y。',21:'大小一样，符号相反。先在两项下面分别标出正、负号，再合并。'})[id];
  if(id===15&&is(0))return '等于零的是两个绝对值的和。先让每个绝对值里面的式子都等于零，再求差。';
  if(id===17){
   if(s%3===1&&is(n*h))return '你把柱子的根数当成了空隙的个数。把第一根和最后一根都画出来，再数空隙。';
   if(s%3!==1&&is(4+2*n))return '第一张桌子已经算在 4 个座位里了。剩下还要拼几张？';
   if(s%3!==1&&is(4*n))return '桌子靠在一起的两条边还能坐人吗？画两张桌子试一试。'
  }
  if(id===18){
   if(s%3===1&&is(2*d))return '这段是超过直达距离的总长度。去车站和折回学校，都走了这段路。';
   if(s%3!==1&&is(k+h))return '你数出了间隔的个数。把起点也算进去，点比间隔多几个？';
   if(s%3!==1&&is(k+h-1))return '只数了中间的整数吗？点放在端点上时，一段为 0，另一段刚好是全长。'
  }
  if(id===21){
   const v=t%2===0?k:-k;
   if(is(-v-2*h-1))return '先检查前一项。平方的 2 写在数字右上角时，数字前的负号没有参加平方。';
   if(is(v+2*h+1))return '检查后一项。负分数的倒数仍然带负号，乘出的是正数还是负数？'
  }
  if(id===24){
   const whole=(6+d)*(h+5);
   if(is(whole))return '这正好是大三角形的面积。看看右上角，哪一小块还没有减去？';
   if(is(whole-(d-1)*(h-1+t%3)))return 'FC 是下半段。右上角小三角形贴着的是 BF，试着用整条边的长减去 FC。'
  }
  if(id===25&&is(Number(q.ans)-n))return '你算到了周四。题目问周三晚上，把周四的变化先遮起来。';
  if(id===26){
   if(is(0))return '零是最后的位置。车开出去又开回来，里程表上的数字会清零吗？';
   if(is(k+k+h))return '前两段都加进去了。从最后停车的位置回到仓库还要走多远？'
  }
  return q.tip
 }


 // Read the paper evidence in the order the child actually worked. Editing a grade,
 // printing a key or practising with the narrated example cannot advance a stage.
 const shortA=[6,16,17,18,21,24],shortB=[1,10,12,15,25,26];
 const reviewItems=p=>[...(p?.missed||[]),...(p?.helped||[])].sort((a,b)=>a-b);
 const taken=p=>p.taken||day(new Date(p.graded));
 const realDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&day(new Date(s+'T12:00:00'))===s;
 // Older date inputs accepted 0001–0999. Preserve the exact date and all marks
 // for repair. Only admit actual calendar days, never guessed dates or text.
 const storedPaperDate=s=>{
  if(realDate(s))return true;
  if(typeof s!=='string'||!/^0\d{3}-\d\d-\d\d$/.test(s)||s.startsWith('0000-'))return false;
  const t=new Date(s+'T12:00:00Z');
  return Number.isFinite(t.getTime())&&t.toISOString().slice(0,10)===s
 };
 const usablePaperGrade=(p,today=day())=>p.missed!==null&&realDate(taken(p))&&taken(p)<=today;
 const paperDateToCheck=p=>!!p&&(p.missed!==null&&!usablePaperGrade(p)||
  !!p.partDraft&&(!realDate(p.partDraft.taken)||p.partDraft.taken>day()));
 function validGrade(p){
  if(p.taken!==undefined&&(!storedPaperDate(p.taken)||p.missed===null))return false;
  const h=p.helped;
  return h===undefined||p.missed!==null&&Array.isArray(h)&&new Set(h).size===h.length&&
   h.every(j=>Number.isInteger(j)&&j>=0&&j<p.rows.length&&!p.missed.includes(j))
 }
 function paperResult(p){
  if(paperDateToCheck(p))return '日期待核对';
  if(p.partDraft)return '暂存 '+(18-partSummary(p.partDraft.marks).left)+' / 18';
  if(!p.missed)return '待批改';
  if(p.rows.length<6)return '独立 '+(p.rows.length-reviewItems(p).length)+' / '+p.rows.length;
  return points(p)+' 分'
 }
 // Keep every explicitly marked step. Compatible steps share a question.
 // Other contexts stay due until a fresh independent question checks each one.
 function stepGroups(i,steps){
  const groups=[];
  for(const k of new Set(steps)){
   const group=groups.find(g=>[0,1,2].some(m=>covers([i,m],[...g,k])));
   if(group)group.push(k);else groups.push([k])
  }
  return groups
 }
 function pointToNext(w){
  w.steps=w.waiting[0]||[];w.focus=w.steps[0];
  const outstanding=w.waiting.flat();
  const candidates=w.sources.filter(r=>r.keys.length?r.keys.some(k=>outstanding.includes(k)):w.waiting.length===w.groups.length);
  w.sources=candidates;
  const open=r=>['miss','new'].includes(r.status);
  const matches=r=>r.keys.some(k=>w.steps.includes(k));
  const r=candidates.find(r=>open(r)&&matches(r))||candidates.find(open)||candidates.find(matches)||candidates[0];
  if(r)Object.assign(w,{j:r.j,t:r.t,code:r.code,review:r.status})
 }
 function revisionPlan(papers=history(),today=day()){
  const work=new Map();
  const get=i=>{
   if(!work.has(i))work.set(i,{i,stage:0,due:'',kind:'new',last:'',lastUse:new Map(),issued:new Set(),order:work.size});
   return work.get(i)
  };
  [...shortA,...shortB].forEach(get);
  const ordered=papers.filter(p=>usablePaperGrade(p,today))
   .sort((a,b)=>taken(a).localeCompare(taken(b))||a.graded-b.graded);
  for(const p of ordered){
   const date=taken(p);
   for(const i of new Set(p.rows.map(row=>row[0]))){
    if(i===27)continue;
    const w=get(i),indices=p.rows.flatMap(([id],j)=>id===i?[j]:[]);
    const miss=indices.filter(j=>p.missed.includes(j)),help=indices.filter(j=>p.helped?.includes(j));
    const attempts=indices.map(j=>keyOf(question(...p.rows[j])));
    // A spaced paper is explicitly identified. Regrading a regular paper,
    // or answering the same question too soon, never promotes it.
    const novel=indices.filter((j,l)=>{
     const k=attempts[l],s=p.rows[j][1];
     return !w.lastUse.has(k)||recallSeed(s)&&!w.issued.has(s)&&w.lastKey!==k&&addDays(w.lastUse.get(k),7)<=date
    });
    attempts.forEach((k,l)=>{w.lastUse.set(k,date);w.issued.add(p.rows[indices[l]][1]);w.lastKey=k});
    if(miss.length||help.length){
     const focus=miss.concat(help);
     // Keep a source per sub-question. A later grade for the same step
     // replaces only that step, never an unrelated task from the earlier row.
     const keepMiss=w.last===date&&w.kind==='wrong';
     const past=w.stage===0?w.sources||[]:[];
     const freshPass=new Set();
     if(p.helped&&w.due<=date&&w.last!==date)for(const j of novel){
      if(p.partMarks){
       for(let t=3*j;t<3*j+3;t++)if(p.partMarks[t]==='pass')freshPass.add(partKey(p,t))
      }else if(!focus.includes(j))for(const key of focusOptions(p.rows[j]))freshPass.add(key)
     }
     const prior=w.stage===3?[]:(w.groups||[]).flat();
     const current=focus.flatMap(j=>tasksAt(p,j).map(t=>{
      const key=taskKey(p,t);
      return {code:p.code,j,t,status:taskStatus(p,t),keys:key?[key]:[],scope:focusOptions(p.rows[j]),date}
     }));
     const candidates=keepMiss&&!miss.length?past.concat(current):current.concat(past);
     const sources=[];
     for(const src of candidates){
      const inferred=!src.keys.length&&src.scope.length>0;
      const keys=inferred?src.scope:src.keys;
      if(past.includes(src)&&keys.length&&keys.every(k=>freshPass.has(k)))continue;
      if(keys.length&&sources.some(a=>a.code!==src.code&&keys.every(k=>a.keys.includes(k))))continue;
      sources.push({...src,keys,inferred:inferred||src.inferred})
     }
     const groups=stepGroups(i,prior.concat(sources.flatMap(a=>a.keys)));
     w.inferred=sources.some(a=>a.inferred)||(w.stage<3&&!!w.inferred);
     const kind=miss.length||keepMiss?'wrong':'help';
     Object.assign(w,{stage:0,groups,waiting:groups,sources,kind,due:addDays(date,1),last:date});
     pointToNext(w);
     continue
    }
    if(!p.helped){
     if(w.kind==='new')Object.assign(w,{kind:'legacy',last:date,code:p.code});
     continue
    }
    if(w.stage===3||w.due>date||w.last===date||!novel.length)continue;
    if(w.waiting?.length){
     w.waiting=w.waiting.filter(keys=>!novel.some(j=>covers(p.rows[j],keys)));
     if(w.waiting.length){pointToNext(w);continue}
     w.waiting=w.groups;w.steps=w.groups[0]||[];w.focus=w.steps[0]
    }
    w.sources=[];
    const stage=w.stage+1;
    Object.assign(w,{stage,kind:'independent',last:date,due:stage===3?'':addDays(date,stage===1?2:7),code:p.code,j:null})
   }
  }
  const items=Array.from(work.values());
  for(const w of items){
   // Many worksheets can be marked on one day. If only previously seen
   // items remain, show the first eligible day instead of claiming it is due.
   // The smallest ordinary retest set has 20 forms. Avoid enumerating
   // candidates when the recent history cannot fill a set.
   const cutoff=w.due&&w.lastUse.size>=20&&addDays(w.due,-7);
   if(cutoff&&Array.from(w.lastUse.values()).filter(d=>d>cutoff).length>=19){
    const next=revisionRow(w,[],0,today);
    if(next&&recallSeed(next[1])){
     const unlock=addDays(w.lastUse.get(keyOf(question(...next))),7);
     if(unlock>w.due)w.due=unlock
    }
   }
   w.group=w.stage===3?'passed':!w.due?'initial':w.due>today?'later':'ready';
   w.explain=w.group==='later'&&w.sources?.length>0&&w.stage===0&&['miss','new'].includes(w.review);
   w.label=w.kind==='new'?'还没有纸卷记录':w.kind==='legacy'?'旧卷未记录是否提示':
    w.kind==='wrong'||w.kind==='help'?(w.kind==='wrong'?'做错':'提示后对')+(['fixed','first'].includes(w.review)?' · 已自测':' · 可听讲解'):
    w.stage===1?'独立做对 · 隔两天测':w.stage===2?'换题通过 · 隔周测':'隔周复测通过';
   if(w.focus)w.label=(w.inferred?'按题面复测 · ':'')+w.steps.map(k=>focusSteps[k][0]).join('、')+(w.inferred&&w.stage===0?'':' · '+(w.stage===0?(w.kind==='wrong'?'做错':'提示后对'):w.stage===3?'已通过':'独立对 '+w.stage+' 次'))
   if(w.groups?.length>1&&w.stage<3){
    const completed=w.groups.length-w.waiting.length;
    w.label='本轮已测 '+completed+' / '+w.groups.length+' 组 · 接着测'+w.steps.map(k=>focusSteps[k][0]).join('、')
   }
  }
  const groups=['ready','explain','initial','later','passed'];
  const priority=w=>groups.indexOf(w.explain?'explain':w.group);
  items.sort((a,b)=>priority(a)-priority(b)||a.due.localeCompare(b.due)||a.stage-b.stage||a.order-b.order);
  const bucket=id=>items.filter(w=>w.group===id);
  const ready=bucket('ready'),initial=bucket('initial'),later=bucket('later'),passed=bucket('passed');
  const pick=(ready.length?ready:initial).slice(0,6).map(w=>w.i);
  return {items,ready,initial,later,passed,pick,today,graded:ordered.length,explain:items.filter(w=>w.explain)}
 }
 function paperPlanLink(){
  const plan=revisionPlan();
  const title=plan.ready.length?'今天可复测 '+plan.ready.length+' 个考点':plan.explain.length?'先订正 '+plan.explain.length+' 个考点':plan.initial.length?'还有 '+plan.initial.length+' 个考点待测':plan.later.length?'下次复测 '+md(plan.later[0].due):'已完成隔周复测';
  return `<button type="button" class="btn xp-entry" data-plan-open>${ico('print')}纸卷复测　${title} ${ico('next')}</button>`
 }
 // Keep each topic to one question. Prefer a new context and a different
 // numerical instance, even if an earlier paper was only saved for printing.
 function revisionRow(item,prior,version=0,today=day()){
  const i=item.i,used=prior.filter(([id])=>id===i).map(r=>question(...r)),last=used.at(-1);
  if(!used.length&&!item.lastUse.size&&!version&&!item.focus)return [i,starter[i]==null?i:starter[i]+7];
  const waiting=new Set(used.map(keyOf)),issued=new Set([...item.issued,...used.map(q=>q.s)]);
  const seed=(starter[i]??i)+7*(1+version+used.length),steps=item.steps||item.focus;
  const previousKey=last&&keyOf(last),cutoff=addDays(today,-7);
  let best=-1,chosen,revisit,oldest,oldKey;
  function consider(s){
   if(!covers([i,s],steps))return;
   const q=question(i,s),key=keyOf(q);
   if(item.lastUse.has(key)){
    const date=item.lastUse.get(key);
    if(s>=1000000||key===item.lastKey||issued.has(s+recallStart))return;
    const bothDue=oldest&&oldest<=cutoff&&date<=cutoff;
    const change=key!==previousKey&&oldKey===previousKey;
    if(!oldest||date<oldest&&(!bothDue||key!==previousKey)||bothDue&&change){
     oldest=date;oldKey=key;revisit=[i,s+recallStart]
    }
    return
   }
   if(issued.has(s))return;
   const fresh=!last||(i===16?q.answer!==last.answer:s%3!==last.s%3);
   const score=4*Number(!waiting.has(key))+2*Number(key!==previousKey)+Number(fresh);
   if(score>best){chosen=[i,s];best=score}
  }
  // Draw a different real-life example for an interval retest. No other
  // question type or previously printed seed is changed.
  if(i===17&&['gaps','length'].includes(item.focus)){
   for(let j=0;j<gapCount&&best<6;j++)consider(gapStart+3*((seed*13+j)%gapCount))
  }
  for(let z=0;z<3600;z++){
   if(best===7||best>=6&&z>=360)break;
   consider((seed+z)%1000000)
  }
  if(!chosen&&i===17)for(let j=0;j<gapCount&&!chosen;j++)consider(gapStart+3*j);
  return chosen||revisit
 }
 function makeRevision(plan,pick,version,previous=[]){
  if(!pick.length)return null;
  const prior=history().flatMap(p=>p.rows).concat(previous),rows=[];
  for(const i of pick){
   const item=plan.items.find(w=>w.i===i);
   rows.push(revisionRow(item,prior,version,plan.today))
  }

  rows.sort((a,b)=>question(...a).type-question(...b).type||spread.indexOf(a[0])-spread.indexOf(b[0])||a[0]-b[0]);
  return {rows,code:code(rows),date:day(),missed:null}
 }
 function schedulePanel(plan,chosen,btn,doc){
  const spaced=doc?.rows.filter(([,s])=>recallSeed(s)).map(([i])=>i)||[];
  const n=chosen.length,when=plan.later[0]?.due,summary=plan.ready.length?'今天有 '+plan.ready.length+' 个考点到期，先测更早到期的。':plan.explain.length?'先点「订正」听讲解，明天再测。'+(plan.initial.length?'今天可另练未测考点。':''):plan.initial.length?'今天没有到期题，先从待测考点里选。':when?'今天没有到期题，下次在 '+md(when)+'。':'本轮已完成，可自选考点再练。';
  const head={explain:'先订正，明天再测',ready:'今天可复测',initial:'待首次独立验证',later:'接下来',passed:'已通过隔周复测'};
  function line(w,j){
   const active=chosen.includes(w.i),disabled=n>=6&&!active;
   const link=w.sources?.length>0&&(w.kind==='wrong'||w.kind==='help');
   const stamp=w.group==='ready'?(w.due===plan.today?'今天':'已到期'):w.group==='later'?md(w.due):w.last?md(w.last):'';
   const prev=plan.items[j-1];
   return (w.group!==prev?.group||w.explain!==prev?.explain?`<h3>${head[w.explain?'explain':w.group]}</h3>`:'')+`<div class="xp-row"><label title="${w.last?md(w.last)+' · 卷号 '+w.code:'月考第 '+w.i+' 题'}">
    <input type="checkbox" data-scheduled="${w.i}" ${active?'checked':''} ${disabled?'disabled':''}><span><b>${w.i}　${labels[w.i]}</b><small>${w.label}</small></span>
    <time>${stamp}</time></label>${link?btn('explain'+w.i,'订正','ex-link','aria-label="订正月考第 '+w.i+' 题对应的练习"'):''}</div>`
  }
  return `<div class="ex-panel xp-panel">
   <div class="ex-label">${md(plan.today)}　纸卷复测 <span>隔周通过 ${plan.passed.length} / ${plan.items.length}</span></div>
   <p class="ex-note">${summary}${spaced.length?`月考第 ${spaced.join("、")} 题的练习是间隔回顾。距上次作答满 7 天，独立做对才计入进度。`:"每个考点出 1 道新题。"}</p>
   <div class="ex-label">已选 ${n} / 6 <span>${btn('suggest','按建议选','ex-link')}${btn('none','清空','ex-link')}</span></div>
   <div class="ex-list" aria-label="按月考题号选择复测考点">${plan.items.map(line).join('')}</div>
   <p class="ex-note">做错或用过提示，次日再试。独立做对，隔 2 天换题，再做对隔 7 天测。提前答对或重做原题不提前通过。</p>
   <div class="ex-ops">${btn('vary',ico('refresh')+'换一套','',n?'':'disabled')+btn('save',ico('book')+'保存本卷','',n?'':'disabled')}</div></div>`
 }


 // The child explains a method before the adult reveals the printed answer.
 function askAfter(q){
  if(gapSeed(q.id,q.s))return '如果知道总长和每段的长度，怎样倒推有几个点？为什么要加 1？';
  const prompt={
   1:'如果每盒多一支笔，总数会增加几支？为什么？',
   2:'数轴上要把零算进去吗？从哪边开始数？',
   3:'暂时遮住答案，你会用什么运算验算？',
   4:'为什么可以把一个整的拆成几份，再和原来的分数相加？',
   5:'数一数，一共有几个因数、几个乘号？',
   6:q.s%3===1?'没上车的人要算进开走的车里吗？':'把空位补齐后，组数会不会变？',
   7:'从原点往两个方向各走这么远，会落在几个点上？',
   8:'你怎样确认这个公因数已经是最大的了？',
   9:'哪个答案与原数相加得零？哪个和原数相乘得一？',
   10:q.s===13?'一小时的四分之一是多少分钟？怎样把结果换回小时检查？':q.s%3===1?'一整小时有多少分钟？怎样把结果换回小时检查？':'分钟为什么要除以 60？',
   11:'如果把相反方向记作正方向，答案哪里会变？',
   12:'如果正数和负数各少一个因数，积的符号会变吗？',
   13:'相反数与倒数各有什么用来检查的性质？',
   14:'十位的数字增加 1，整个数会增加多少？',
   15:'如果第一段距离大于零，另一段可能把它抵消吗？',
   16:'整数部分一样时，怎样判断哪个负数离零更近？',
   17:q.s%3===1?'画两个点，中间有几段？再添一个点会多几段？':'先摆两个，你能指出哪条边只需要数一次吗？',
   18:q.s%3===1?'车站超过端点的一段为什么要来回走两次？':'把点放在端点，再往外移一格，距离和会怎样变？',
   19:'减去一个负数时，数轴上要往哪个方向移动？',
   20:'你是从哪个运算开始的？说说理由。',
   21:'你能指出平方的底数吗？做除法时要将哪个数取倒数？',
   22:'怎样检查分配时有没有漏掉一项？',
   23:'先去掉里面的括号，哪几项要变号？',
   24:'如果点 F 向上移动一点，阴影面积变大还是变小？',
   25:'周四的价格要算到第几次变化？周五的涨跌能提前用吗？',
   26:'回到原点时位置是零，为什么总路程不等于零？',
   27:'连除时，有几个数就有几个除号吗？'
  };
  return q.id===1&&q.s%3!==1?'一个数也可以是代数式吗？带等号的整个式子叫什么？':prompt[q.id]
 }
 function retestNote(q,key,mini){
  if(key)return `<div class="xp-ask"><b>问孩子</b>${sheetMath.html(askAfter(q))}</div>`;
  if(!mini)return '';
  return `<div class="xp-work"><span>写一写或画一画你的思路</span><span>我这样检查</span></div>`
 }


 const minutes={1:3,2:5,3:8,4:10,5:13,6:15,12:35,18:50};
 const choices=[...Array(27)].map((_,i)=>i+1);
 function code(rows){
  let n=2166136261;
  for(const ch of JSON.stringify(rows))n=Math.imul(n^ch.charCodeAt(0),16777619);
  return (n>>>0).toString(36).toUpperCase().padStart(7,'0')
 }
 function valid(p,recompute=false){
  return !!p&&Array.isArray(p.rows)&&[1,2,3,4,5,6,12,18].includes(p.rows.length)&&p.rows.every(x=>Array.isArray(x)&&x.length===2&&Number.isInteger(x[0])&&x[0]>=1&&x[0]<=27&&Number.isInteger(x[1])&&x[1]>=0)&&(p.rows.every(([i,s])=>s<1000000||gapSeed(i,s)||i!==27&&recallSeed(s))||isGuided(p))&&
   typeof p.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&p.code===code(p.rows)&&(p.missed===null||Array.isArray(p.missed)&&new Set(p.missed).size===p.missed.length&&p.missed.every(j=>Number.isInteger(j)&&j>=0&&j<p.rows.length)&&Number.isSafeInteger(p.graded)&&p.graded>0)&&validGrade(p)&&validFocus(p)&&validParts(p)&&checkReview(p,recompute)
 }
 const history=()=>Array.isArray(state.papers)?state.papers.filter(p=>valid(p)):[];
 const points=(p,missed=p.missed)=>p.partMarks?partSummary(p.partMarks).score:p.rows.length<6?null:100-missed.reduce((t,k)=>t+scores[p.rows.length][k],0);
 function profile(){
  const saved=history().filter(x=>usablePaperGrade(x)).sort((a,b)=>taken(a).localeCompare(taken(b))||a.graded-b.graded);
  const plan=revisionPlan(saved);
  return choices.map(i=>{
   let errors=0,unresolved=0,help=0,passed=0;
   function series(list){
    if(!list?.length)return;
    const last=list.at(-1);
    errors+=list.filter(x=>!x.ok).length;
    // Keep the original miss in the count without calling it an open task
    // or treating a successful correction as an unaided first answer.
    if(!last.ok){if(!last.corrected)unresolved++}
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
   const old=errors,tests=[];let rechecked=false,fixed=false,assisted=false;
   for(const p of saved){
    const marks=p.rows.flatMap(([id],j)=>id===i?[!p.missed.includes(j)]:[]);
    if(marks.length){
     assisted=p.helped?.some(j=>p.rows[j][0]===i)||false;
     tests.push(marks.every(Boolean));errors+=marks.filter(v=>!v).length;
     const statuses=p.missed.filter(j=>p.rows[j][0]===i).map(j=>reviewStatus(p,j));
     rechecked=statuses.length>0&&statuses.every(s=>s==='first'||s==='fixed');
     fixed=rechecked&&statuses.includes('fixed')
    }
   }
    // A second correct paper on the same day or one that skipped the
    // marked step must not override the evidence used by the retest plan.
    const record=plan.items.find(w=>w.i===i);
    const pending=record?.kind==='wrong'||record?.kind==='help';
    if(pending){
     assisted=record.kind==='help';
     rechecked=['first','fixed'].includes(record.review);
     fixed=rechecked&&record.review==='fixed'
    }
    const paperMiss=pending?record.kind==='wrong':tests.at(-1)===false;
    const corrected=!pending&&tests.at(-1)===true;
   const retest=fixed||!!old&&!corrected;
   const partial=record?.waiting?.length<record?.groups?.length;
   const priority=partial?490:paperMiss&&!rechecked?500:assisted?420:unresolved?400:retest?300:help&&!corrected?200:errors?120:spread.includes(i)?(passed||corrected?35:90):0;
   const reason=partial?'另一步待复测':paperMiss&&!rechecked?'纸卷有错':assisted?'纸卷用过提示':unresolved?('待订正 · 错 '+errors+' 次'):rechecked&&!fixed?'换题首答正确':retest?'订正后复测':help&&!corrected?'用过提示':corrected?'纸卷已对':errors?'曾错 '+errors+' 次':passed?'已有练习':i===26?'空白待核':spread.includes(i)?'月考圈题':i===27?'仅自选':'可加练';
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
 function create(ids,count,version,avoid=[],targets={}){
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
    if(!m&&!covers([id,q.s],targets[id]))continue;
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
  const done=history().filter(p=>usablePaperGrade(p)).sort((a,b)=>taken(b).localeCompare(taken(a))||b.graded-a.graded);
  if(!done.length)return '';
  const last=done[0],topics=[...new Set(reviewItems(last).map(j=>last.rows[j][0]))];
  const unit=taskUnit(last);
  const summary=last.partMarks?stepsReport(last):'做错 '+last.missed.length+' 题'+(last.helped?'　提示后对 '+last.helped.length+' 题':'　提示情况未记录');
  const compare=last.partMarks?`　<button type="button" class="btn flat" data-part-code="${last.code}">${compareParts(last)?'两卷对照':'小问记录'} ${ico('next')}</button>`:'';
  const action=topics.length?`<br>换题首答正确 ${reviewCount(last,'first')}${unit}，提示后改对 ${reviewCount(last,'fixed')}${unit}，待继续 ${reviewCount(last,'miss')+reviewCount(last,'new')}${unit}　<button type="button" class="btn flat" data-review-code="${last.code}">继续订正 ${ico('arrow')}</button>`:'';
  return `<p class="ex-report">已批改 ${done.length} 套纸卷　·　最近一套 ${last.code}　·　${last.rows.length<6?paperResult(last):"估分 "+points(last)+" / 100"}　·　${summary}${compare}<br>${topics.length?'需巩固的月考考点　'+topics.map(i=>`<a href="#paper/${i}">第 ${i} 题 · ${labels[i]}</a>`).join('　'):'这套卷全部答对，隔几天可再换一套复测。'}${reviewDetails(last)}${action}</p>`
 }
 function renderQuestion(q,j,weight,key,sectionTitle,note=''){
  const math=t=>sheetMath.html(String(t)),no=j+1;
  const label=`<b class="ex-no">${no}.</b>`;
  const heading=sectionTitle?`<div class="ex-section">${sectionTitle}</div>`:'';
  const meta=weight?`<span class="ex-pt">${weight} 分</span>`:'';
  if(key)return `<section class="ex-cell ex-solution">${heading}<div class="ex-content">${label}<div class="ex-txt"><div class="ex-from">对应月考第 ${q.id} 题　·　${labels[q.id]}</div><div class="ex-result">${math(q.answer)}</div><div class="ex-why">${math(q.why)}</div>${note}</div>${meta}</div></section>`;
  return `<section class="ex-cell ex-kind${q.type}">${heading}<div class="ex-content">${label}${questionText(q,true)}${meta}</div>${note}</section>`
 }
 function questionText(q,blank){
  if(q.parts)return guidedText(q);
  const math=t=>sheetMath.html(String(t));
  const opts=q.choices?`<div class="ex-options ${q.choices.some(c=>c.length>15||/[\u4e00-\u9fff]{5}/.test(c))?'ex-long':''}">${q.choices.map((s,l)=>`<div><b>${'ABCD'[l]}.</b> ${math(s)}</div>`).join('')}</div>`:'';
  const space=blank&&q.type===1&&!q.inline?'<div class="ex-blank"></div>':'';
  return `<div class="ex-txt">${q.figure||''}<div class="ex-body">${q.q.split('□').map(math).join('<span class="ex-box" aria-label="填空"></span>')}${q.choices?'（　　　）':''}</div>${opts}${q.axis||''}${space}</div>`
 }
 function paperHTML(p,key=false){
  const topics=p.rows.map(row=>question(...row)),types=[...new Set(topics.map(q=>q.type))];
  const guided=isGuided(p),small=topics.length<6,second=p.code==='0T448CA';
  const prefix=guided?(key?'参考答案与解析 · ':guidedLetter(p)==='C'?'数学分步练习 · ':'数学换题复测 · ')+guidedLetter(p)+' 卷':(key?'参考答案与解析':small?'数学复测练习':'数学易错题专项卷')+(second?' · B 卷':'');
  const rows=topics.map((q,j)=>{
   if(guided)return guidedCell(q,j,scores[6][j],key);
   const title=!key&&topics[j-1]?.type!==q.type?'一二三四'[types.indexOf(q.type)]+'、'+section[q.type]+(q.type===2?'　<span>写出必要的计算过程</span>':''):'';
   const note=second||topics.length<=3?retestNote(q,key,topics.length<=3):'';
   return renderQuestion(q,j,scores[topics.length]?.[j],key,title,note)
  });
  const num=rows.length;
  const pages=[];
  for(let n=0;n<num;n+=6){
   const first=n===0;
   pages.push(`<article class="ex-page ${key?'ex-key':''}${small?' xp-mini':''}${second?' xp-second':''}${topics.length<=3?' xp-note':''}${guided?' xf-sheet':''}">
    <div class="ex-kicker"><b>知新　/　上海预初数学</b><span>六年级第一学期　·　12 月月考复习</span><span>卷号　${p.code}</span></div>
    <div class="ex-title"><strong>${prefix}</strong>${!key&&first&&small?'<div>姓名 <i></i>　日期 <i></i></div>':!key&&first?'<div>姓名 <i></i>　日期 <i></i>　得分 <i></i></div>':`<small>第 ${n+1} 至 ${Math.min(n+6,num)} 题</small>`}</div>
    <div class="ex-sub">${guided?(key?'按小问核对，听孩子说一说理由。用不同方法得到正确结果也可以。':'6 道题　18 个小问　满分 100 分　建议 25 分钟　请分步写出计算过程。'):key?'按题号核对，等值且符合题意的其他写法也可得分。':'全卷 '+num+' 题　　'+(small?'按题记录　　':'满分 100 分　　')+'建议用时 '+minutes[num]+' 分钟　　请独立完成，分数要约到最简。'}</div>
    <div class="ex-items">${rows.slice(n,n+6).join('')}</div>
    <div class="ex-bottom"><span>${key?'家长用卷　·　建议先让孩子说说自己的思路':'学生用卷　·　请检查符号、括号和单位'}</span><span>第 ${n/6+1} 页　/　共 ${Math.ceil(num/6)} 页</span></div>
   </article>`)
  }
  return pages.join('')
 }

 // Measure typeset cards in the real print font before pagination. The page break
 // stays outside the question, diagram and writing area, even on single-topic sets.
 function layout(stack,p,key,correction=false){
  stack.innerHTML=correction?correctionHTML(p):paperHTML(p,key);
  const first=stack.firstElementChild,template=first.cloneNode(true);
  const cells=[...stack.querySelectorAll('.ex-cell')],list=first.querySelector('.ex-items');
  const cap=list.clientHeight-18,guided=isGuided(p);
  stack.classList.add('ex-measuring');
  const measure=()=>cells.map(c=>Math.ceil(c.getBoundingClientRect().height)+1);
  let heights=measure();
  const total=arr=>arr.reduce((a,b)=>a+b,0);
  if(!key&&!correction&&!guided&&cells.length===6&&total(heights)>cap){
   first.classList.add('xr-short');
   const small=measure();
   if(total(small)<=cap){heights=small;template.classList.add('xr-short')}
  }
  stack.classList.remove('ex-measuring');
  const n=cells.length,dp=[];
  dp[n]={pages:0,cost:0};
  for(let i=n-1;i>=0;i--){
   let h=0;
   for(let j=i+1;j<=n&&j<=i+(guided||correction?3:key?6:8);j++){
    h+=heights[j-1];
    if(j>i+1&&h>cap)break;
    const pages=dp[j].pages+1,cost=dp[j].cost+(cap-h)**2;
    if(!dp[i]||pages<dp[i].pages||pages===dp[i].pages&&cost<dp[i].cost)dp[i]={pages,cost,j};
   }
  }
  stack.replaceChildren();
  for(let i=0;i<n;i=dp[i].j){
   const j=dp[i].j,page=template.cloneNode(true);
   if(i&&correction)page.querySelector('.ex-title').lastElementChild.outerHTML=`<small>专项卷题号　${reviewItems(p).slice(i,j).map(k=>k+1).join('、')}</small>`;
   else if(i)page.querySelector('.ex-title').lastElementChild.outerHTML=`<small>第 ${i+1} 至 ${j} 题</small>`;
   else if(key)page.querySelector('.ex-title small').textContent='第 1 至 '+j+' 题';
   page.querySelector('.ex-bottom').lastElementChild.textContent='第 '+(stack.childElementCount+1)+' 页　/　共 '+dp[0].pages+' 页';
   page.querySelector('.ex-items').replaceChildren(...cells.slice(i,j));stack.append(page)
  }
 }

 // The correction sheet preserves the printed question numbers, not the monthly-test ids.
 function correctionHTML(p){
  const cells=reviewItems(p).map(j=>{
   const q=question(...p.rows[j]);
   return `<section class="ex-cell"><div class="ex-content"><b class="ex-no">${j+1}.</b>${p.partMarks?guidedText(q,tasksAt(p,j).map(t=>t%3)):questionText(q,false)}</div>
    <div class="xr-write">重新解答</div><div class="xr-line">我下次会先检查</div></section>`
  });
  return `<article class="ex-page xr-paper">
    <div class="ex-kicker"><b>知新　/　上海预初数学</b><span>六年级第一学期　·　12 月月考复习</span><span>卷号　${p.code}</span></div>
    <div class="ex-title"><strong>数学${p.helped?.length||p.partMarks?'巩固练习':'错题订正'}单</strong><div>姓名 <i></i>　日期 <i></i></div></div>
    <div class="ex-sub">保留专项卷题号　·　共 ${reviewTasks(p).length}${taskUnit(p)}　　先独立重做，再写一写怎样避免同样的错误。</div>
    <div class="ex-items">${cells.join('')}</div>
    <div class="ex-bottom"><span>订正后，打开「我的试卷」，按卷号找到本卷，换道新题试一试。</span><span></span></div>
   </article>`
 }
 const rvText={new:'待自测',miss:'再想想',fixed:'提示后改对',first:'换题首答正确'};
 function mountReview(host,p,saveProgress,target){
  const exit=host.closest('dialog').querySelector('[data-ex=resume],[data-ex=partBack],[data-ex=shelf]');
  const backLabel=exit.dataset.ex==='partBack'?'返回批改结果':exit.dataset.ex==='resume'?'返回纸卷复测':'返回我的试卷';
  const list=reviewTasks(p),math=t=>sheetMath.html(String(t));
  const pending=j=>['miss','new'].includes(taskStatus(p,j));
  let active=list.includes(target)?target:list.find(pending)??list[0],tab='watch',track=0;
  const relaunch=new Set(),drafts=new Map();
  const $r=sel=>host.querySelector(sel);
  const button=(k,label,cls='',attrs='')=>`<button type="button" data-rv="${k}" class="${cls}" ${attrs}>${label}</button>`;
  const result=()=>taskStatus(p,active);
  host.innerHTML=`<div class="xr-pick"><b>${p.partMarks?'待巩固小问':p.helped?.length?'待巩固':'错题'}</b><div class="xr-list" aria-label="选择专项卷题号"></div><span class="xr-count"></span></div>
   <div class="xr-columns">
    <div class="xr-left"><div class="xr-original"></div>
     <div class="xr-foot">${button('back','上题','xr-back')}<span class="xr-status" role="status"></span>${button('next','下一题 '+ico('next'),'xr-next')}</div>
    </div>
    <div class="xr-right"><div class="xr-tools"><div class="ex-seg">${button('watch',ico('play')+'动画讲解')}${button('quiz','换题自测')}</div><span class="xr-tag"></span></div>
     <div class="xr-body"></div></div>
   </div>`;
  function stopFilm(){if(bcSession&&host.contains(bcSession.root))stopBasicFilm()}
  function navigation(){
   const at=list.indexOf(active),strip=$r('.xr-list');
   strip.innerHTML=list.map(j=>{
    const status=taskStatus(p,j),no=taskLabel(p,j);
    return button('item'+j,`${no}${status==='first'?ico('check'):status==='fixed'?'<small>改对</small>':status==='miss'?'<small>再试</small>':''}`,'xr-n xr-'+status,
     `title="第 ${no} 题 · ${labels[p.rows[partNo(p,j)][0]]} · ${rvText[status]}" aria-label="第 ${no} 题，${rvText[status]}" aria-pressed="${active===j}"`)
   }).join('');
   const here=strip.querySelector('[aria-pressed=true]');
   strip.scrollLeft=Math.max(0,here.offsetLeft-strip.clientWidth/2+here.clientWidth/2);
   $r('.xr-count').textContent='换题首答正确 '+reviewCount(p,'first')+' / '+list.length+'　提示后改对 '+reviewCount(p,'fixed');
   $r('.xr-back').disabled=at===0;
   const next=$r('.xr-next'),more=at<list.length-1;
   next.innerHTML=more?'下一题 '+ico('next'):list.some(k=>k!==active&&pending(k))?'继续订正 '+ico('arrow'):backLabel;
   $r('.xr-status').textContent='第 '+(at+1)+' 道，共 '+list.length+' 道'
  }
  function original(){
   const row=p.rows[partNo(p,active)],q=question(...row),focus=focusSteps[taskKey(p,active)];
   const title=`<div class="xr-meta">专项卷第 ${taskLabel(p,active)} 题　·　${taskHelp(p,active)?'提示后对':'做错'} <span>对应月考第 ${q.id} 题</span></div>`;
   const reflect=q.id===10&&q.s%3===1?'把几分之几小时换成分钟，一整小时要按多少分钟来算？':q.id===6&&q.s%3===1?'没有上车的那些人，算在开走的车里吗？':q.id===6?'想象把最后的空位补齐，原来的组数会不会变？':reflectOn[q.id];
   $r('.xr-original').innerHTML=title+`<h3>${focus?.[0]||labels[q.id]}</h3>${questionText(q,false)}
    <div class="xr-think"><b>先在纸上改一遍</b><div>${math(focus?.[2]||reflect)}</div></div>
    <details class="xr-reveal"><summary>核对原题解法</summary>${q.parts?q.parts.map((a,i)=>p.partMarks&&i!==active%3?'':`<div>（${i+1}）${math(a[1])}</div>`).join(''):`<strong>${math(q.answer)}</strong>`}${p.partMarks?'':`<div>${math(q.why)}</div>`}</details>`;
   const at=partFor(q,taskKey(p,active));
   if(at>=0)$r('.xr-original .xf-parts').children[at].classList.add('xf-focus');
   $r('.xr-original').scrollTop=0
  }
  function focusAction(){
   ($r('.xr-task input')||$r('.xr-task button')||$r('.xr-actions button')||$r('[data-rv=quiz]'))?.focus({preventScroll:true})
  }
  function quiz(){
   const log=focusLog(p,partNo(p,active),taskKey(p,active)),last=log.at(-1),fresh=relaunch.has(active);
   const shown=fresh?null:last,turn=(last?.turn||0)+Number(fresh),step=taskKey(p,active),q=focusProbe(p.rows[partNo(p,active)],turn,step);
   const ok=shown?.ok,status=result();
   const incorrect=shown&&!ok,reply=v=>q.opts?q.opts[+v]:sheetMath.answer(v);
   const form=q.opts?`<div class="xr-options">${q.opts.map((v,j)=>button('choose'+j,math(v),incorrect&&+shown.value===j?'xr-error':'')).join('')}</div>`:
    `<form><div class="xr-entry"><input name="value" aria-label="填写答案" maxlength="48" autocomplete="off" spellcheck="false" placeholder="填写答案，不写单位"><button class="ex-main" type="submit">核对答案</button></div>
     <div class="xr-format" aria-live="polite">分数用 / 输入，整数与分数之间留空格。</div></form>`;
   const originalItem=ok&&p.partMarks?question(...p.rows[partNo(p,active)]):null;
   const talk=originalItem?`<details class="xr-reveal xd-oral"><summary>回到 ${guidedLetter(p)} 卷说一说　${math(originalItem.ask)}</summary>${math(originalItem.check)}</details>`:'';
   const done=ok?`<div class="xr-good"><b>${ico('check')} ${rvText[status]}　${math(reply(shown.value))}</b><div>${math(q.why)}</div></div>${talk}
     <div class="xr-actions">${button('again',ico('refresh')+'再换一题')}${list.some(j=>pending(j))?button('pending','下一道待订正题 '+ico('arrow'),'ex-main'):button('finish',backLabel,'ex-main')}</div>`:'';
   const tip=incorrect?`<div class="xr-cue"><b>刚才填了 ${math(reply(shown.value))}，再想一步</b><div>${math(verdict(q,shown.value).hint||focusHint(p.rows[partNo(p,active)],turn,step,shown.value,q))}</div></div>
    <details class="xr-reveal"><summary>还是不明白，看看解法</summary>${math(q.why)}<div>答案　${math(reply(q.ans))}</div></details>`:'';
   $r('.xr-body').innerHTML=`<div class="xr-task"><small>${fresh||!shown?'换个情境，试着自己做':ok?'这一题做对了':'改一改，再试一次'}</small>
    <div class="xr-q">${q.figure||''}${q.q.split('□').map(math).join('<span class="ex-box" aria-label="填空"></span>')}</div>
    ${ok?'':form}${done}${tip}<div class="xr-alert" role="alert"></div></div>`;
   const formEl=$r('.xr-task form'),input=formEl?.elements.value;
   function submit(value){
    const check=verdict(q,value);
    if(check.error){$r('.xr-alert').textContent=check.error;input?.focus();return}
    const entry={turn,value,ok:check.ok,at:Date.now()};
    if(step)entry.step=step;
    ((p.rechecks??={})[partNo(p,active)]??=[]).push(entry);
    relaunch.delete(active);drafts.delete(active);
    const saved=saveProgress();navigation();display();
    if(!saved)$r('.xr-alert').textContent='这次记录暂时只在当前页面保留。请导出学习备份。'
   }
   if(formEl){
    input.value=drafts.get(active)||'';
    input.oninput=()=>{
     $r('.xr-alert').textContent='';drafts.set(active,input.value);
     const parsed=sheetMath.inputNumber(input.value),box=$r('.xr-format');
     if(parsed.error)box.textContent='分数用 / 输入，整数与分数之间留空格。';
     else box.innerHTML='你的答案　'+math(parsed.display)
    };
    if(input.value)input.oninput();
    formEl.onsubmit=e=>{e.preventDefault();submit(input.value.trim())}
   }else $r('.xr-options')?.addEventListener('click',e=>{
    const target=e.target.closest('[data-rv^=choose]');if(target)submit(target.dataset.rv.slice(6))
   });
   focusAction()
  }
  function display(){
   stopFilm();
   for(const name of ['watch','quiz']){
    const b=$r('[data-rv='+name+']');b.classList.toggle('is-picked',tab===name);b.setAttribute('aria-pressed',String(tab===name))
   }
   const tag=$r('.xr-tag'),pane=$r('.xr-body');
   pane.scrollTop=0;pane.replaceChildren();
   if(tab==='quiz'){tag.textContent=relaunch.has(active)?'换一道新题':rvText[result()];quiz();return}
   const ids=focusFilms(p.rows[partNo(p,active)],taskKey(p,active));
   tag.textContent='生活中的数学';
   if(ids.length>1){
    tag.innerHTML=`<select aria-label="切换讲解内容">${ids.map((id,j)=>`<option value="${j}" ${j===track?'selected':''}>${esc(basicsBank[id][0])}</option>`).join('')}</select>`;
    tag.firstElementChild.onchange=e=>{track=+e.target.value;display()}
   }
   playBasicFilm(false,pane,ids[track],()=>{tab='quiz';display()})
  }
  function change(j){active=j;tab='watch';track=0;navigation();original();display()}
  host.onclick=e=>{
   const cmd=e.target.closest('[data-rv]')?.dataset.rv;
   if(!cmd)return;
   if(cmd.startsWith('item'))change(+cmd.slice(4));
   else if(cmd==='watch'||cmd==='quiz'){
    if(tab===cmd)return;
    tab=cmd;display()
   }else if(cmd==='again'){relaunch.add(active);display()}
   else if(cmd==='back')change(list[list.indexOf(active)-1]);
   else if(cmd==='next'||cmd==='pending'||cmd==='finish'){
    const to=cmd==='finish'?null:(cmd==='next'?list[list.indexOf(active)+1]:null)??list.find(k=>k!==active&&pending(k));
    if(to!=null)change(to);else exit.click()
   }
  };
  host.addEventListener('toggle',e=>{
   const node=e.target;
   if(node.open&&node.matches('.xr-reveal'))node.scrollIntoView({block:'nearest'})
  },true);
  change(active);return stopFilm
 }


 function open(sample='',reviewCode='',reviewTask=null){
  const originRoute=location.hash,trigger=document.activeElement;
  if(document.querySelector('.ex-dialog[open]'))return;
  paperReader.pause();bcSession?.pause();stop(false);stopGapVoice();
  const modal=document.createElement('dialog'),stack=document.createElement('div');
  stack.className='ex-stack';stack.setAttribute('aria-hidden','true');
  modal.className='ex-dialog';modal.setAttribute('aria-labelledby','ex-heading');
  const btn=(id,txt,cls='',attr='')=>`<button type="button" data-ex="${id}" class="${cls}" ${attr}>${txt}</button>`;
  let data=profile(),size=12,mode='auto',manual=[],batch=history().length,doc=null,keys=false,at=0,zoom=false,view='make',marks=new Set(),notice='';
  let focusDraft={},targets={};
  let release=null,helped=new Set(),dateField='',plan,chosen=[],version=0,focusItem=null,fromPlan=false,planDraft=null;
  function loadPlan(refresh=true,shuffle=false){
   if(refresh){plan=revisionPlan();chosen=plan.pick.slice();version=0}
   const old=shuffle?doc?.rows||[]:[];
   doc=makeRevision(plan,chosen,version,old);
   view='plan';keys=false;at=0
  }
  const selected=()=>mode==='auto'?recommend(data,size):mode==='marked'?spread:manual;
  const el=k=>modal.querySelector('.ex-'+k);
  function choose(){
   const ids=selected(),old=doc?.rows||history().at(-1)?.rows||[];
   const steps=mode==='auto'?Object.fromEntries(revisionPlan().items.filter(w=>w.focus&&w.stage<3).map(w=>[w.i,w.steps||w.focus])):targets;
   doc=create(ids,size,batch,old,steps);
   const past=history().find(v=>v.code===doc?.code);
   if(past)doc=past;
   at=0;keys=false;notice=''
  }
  function remember(p=doc){
   if(!valid(p))return false;
   const saved=Array.isArray(state.papers)?state.papers.slice():[],ix=saved.findIndex(v=>v?.code===p.code&&valid(v));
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

  let draft=null,summaryDoc=null;
  function editParts(){
   if(!doc||!isGuided(doc))return;
   const field=view==='grade'?modal.querySelector('[data-taken]'):null;
   if(field&&!field.reportValidity())return;
   // A mode switch may precede saving the whole-paper grade. Only transfer
   // explicitly identified steps. Do not count the draft as a graded paper.
   const original=partInitial(doc),date=doc.partDraft?.taken||(doc.missed?taken(doc):day());
   const initial=field?partInitial({...doc,missed:[...marks],helped:[...helped],focus:focusDraft}):original;
   const t=initial.indexOf(null);
   draft={marks:initial,j:t<0?0:Math.floor(t/3),taken:field?.value||date,
    note:doc.partDraft?'已恢复上次暂存的批改。':'自动暂存到本机，保存后计入复测。'};
   if(!realDate(draft.taken)||draft.taken>day())draft.note='原批改已保留，请核对作答日期再保存。';
   if(field&&(draft.taken!==date||initial.some((k,n)=>k!==original[n])))keepDraft(field);
   if(field&&initial.filter(Boolean).length<marks.size+helped.size)draft.note+=' 没选步骤的题请逐问核对。';
   view='parts';draw()
  }
  function keepDraft(field=modal.querySelector('[data-parts-date]')){
   if(!field.reportValidity())return false;
   draft.taken=field.value;
   doc={...doc,partDraft:{marks:[...draft.marks],taken:draft.taken}};
   draft.note=remember()?'已暂存，保存后更新成绩和复测。':'本机暂存失败，请保留本页并备份。';
   const note=modal.querySelector('.xd-save');
   if(note)note.textContent=draft.note;
   return true
  }
  function partCmd(a){
   if(a==='partTry'||a==='partVary'){practiceParts(a==='partVary');return}
   if(a==='partReturn'){doc=practiceReturn;view='partResult';draw();return}
   if(a==='partEditC'||a==='partEditD')doc=history().find(p=>p.partMarks&&guidedLetter(p)===a.at(-1));
   if(a==='parts'||a.startsWith('partEdit')){editParts();return}
   if(a==='partReport'||a==='partBack'){
    if(a==='partBack')doc=summaryDoc;
    view='partResult';draw();return
   }
   if(a==='partStart'||a.startsWith('partCheck')){
    summaryDoc=doc;doc=compareParts(doc)?.after||doc;
    fromPlan=false;focusItem=a==='partStart'?null:+a.slice(9);view='review';draw();return
   }
   if(!draft||view!=='parts')return;
   if(a==='partDiscard'){
    if(!doc.partDraft||!window.confirm('放弃这次暂存的批改？已保存的成绩和自测记录会保留。'))return;
    doc={...doc};delete doc.partDraft;
    const ok=remember();draft=null;view='shelf';notice=ok?'已放弃暂存':'暂存变更未能写入本机';draw();return
   }
   const field=modal.querySelector('[data-parts-date]');
   if(!field.reportValidity())return;
   const d=draft;
   d.taken=field.value;
   if(a==='partCommit'){
    if(d.marks.includes(null))return;
    doc=finishParts(doc,d.marks,d.taken);
    if(!remember()){d.note='保存失败，请备份学习记录并重试。';draw();return}
    data=profile();draft=null;view='partResult';draw();return
   }
   if(a.startsWith('partGo'))d.j=+a.slice(6);
   else if(a==='partNext'){
    for(let n=1;n<=6;n++){
     const j=(d.j+n)%6;
     if(!d.marks.includes(null)||d.marks.slice(3*j,3*j+3).includes(null)){d.j=j;break}
    }
   }else{
    if(a==='partPass'){
     for(let t=d.j*3;t<d.j*3+3;t++)if(d.marks[t]===null)d.marks[t]='pass'
    }else if(a.startsWith('partSet')){
     const [t,k]=a.slice(7).split('-');
     d.marks[t]=d.marks[t]===k?null:k
    }
    keepDraft()
   }
   draw(false,'[data-ex="'+a+'"]')
  }
  function partButton(p){
   if(!p||!isGuided(p))return '';
   if(paperDateToCheck(p)&&(p.partDraft||p.partMarks))return btn('parts','核对作答日期','ex-main');
   if(p.partDraft)return btn('parts','继续批改 · '+(18-partSummary(p.partDraft.marks).left)+' / 18','ex-main');
   return p.partMarks?btn('partReport',compareParts(p)?'查看两卷对照':'查看小问记录','ex-main'):btn('parts','逐小问批改','ex-main')
  }


  // Keep a reference to the graded paper while previewing fresh problems.
  let practiceSource=null,practiceReturn=null;
  function practiceParts(shuffle){
   if(!shuffle){
    practiceReturn=doc;practiceSource=compareParts(doc)?.after||doc;version=0
   }else version++;
   const base=practiceSource,queue=revisionPlan([base],taken(base));
   const ids=reviewItems(base).map(j=>base.rows[j][0]);
   if(!ids.length)return;
   const fresh=makeRevision(queue,ids,version,shuffle?doc.rows:[]);
   doc=history().find(p=>p.code===fresh.code)||fresh;
   at=0;keys=false;view='partPractice';draw()
  }
  function practicePanel(){
   const p=practiceSource,letter=guidedLetter(p),total=reviewTasks(p).length;
   const links=doc.rows.map(([id],j)=>{
    const prev=p.rows.findIndex(r=>r[0]===id),tasks=tasksAt(p,prev);
    const what=tasks.map(t=>`<small>（${t%3+1}）${focusSteps[taskKey(p,t)][0]} · ${meanings[p.partMarks[t]]}</small>`).join('');
    return btn('jump'+j,`<b>${j+1}</b><span>${labels[id]}${what}</span><small>${letter} 卷第 ${prev+1} 题</small>`,'xf-jump')
   }).join('');
   return `<div class="ex-panel">
    <div class="ex-label">薄弱步骤专项练习<span>${doc.rows.length} 题 · 约 ${minutes[doc.rows.length]} 分钟</span></div>
    <p class="ex-note">按 ${letter} 卷做错或提示后才做对的 ${total} 个小问出题。同一道题的步骤放在一起练，每个考点 1 道题。</p>
    <div class="ex-list" aria-label="练习与原卷对应关系">${links}</div>
    <div class="xd-switch">${btn('partReturn',ico('prev')+'返回批改结果','ex-link')}<span class="ex-note">学生卷不含提示和答案</span></div>
    <div class="ex-ops">${btn('partVary',ico('refresh')+'换一套')+btn('save',ico('book')+'保存本卷','ex-main')}</div></div>`
  }
  function guidedMenu(){
   const letter=guidedLetter(doc),questions=doc.rows.map(r=>question(...r)),saved=history().some(p=>p.code===doc.code);
   return `<div class="ex-panel xf-panel">
    <div class="ex-label">${letter==='C'?'分步练习 C 卷':'换题复测 D 卷'}<span>6 题 · 18 小问 · 25 分钟</span></div>
    <p class="ex-note">${letter==='C'?'逐小问批改，分别记录独立做对、提示后对和做错的步骤。':'用相同的六个考点换个情境再做。两卷都逐小问批改后，可逐项对照。'}学生卷和家长解析各 2 页。</p>
    <div class="ex-list" aria-label="分步练习目录">${questions.map((q,j)=>btn('jump'+j,`<b>${j+1}</b><span>${q.title}<small>${q.parts.map(p=>focusSteps[p[2]][0]).join(' → ')}</small></span><small>月考 ${q.id}</small>`,'xf-jump')).join('')}</div>
    <div class="xd-switch">${btn('auto',ico('prev')+'自由出卷','ex-link')+(letter==='C'?btn('transfer','下一套 · D 卷 '+ico('next'),'ex-link'):btn('guided','回看 C 卷 '+ico('next'),'ex-link'))}</div>
    <div class="ex-ops">${(saved?doc.partMarks||doc.partDraft?btn('shelf','我的试卷'):btn('mark','整题快批'):btn('save',ico('book')+'保存本卷'))+partButton(doc)}</div></div>`
  }
  function options(){
   const ids=selected(),set=new Set(ids.slice(0,size)),urgent=data.filter(a=>a.hot).length;
   const explanation=mode==='auto'?(urgent?'优先练纸卷错题、待订正和反复出错的考点，再用月考重点补足。':'暂无待订正记录，先按月考圈题安排练习。'):mode==='marked'?'根据月考的 12 个重点考点出新题，第 27 题仅供自选。':'可先清空，再按原题号勾选。考点少于题量时，同一考点会换问法。';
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
   <div class="xd-duo">${btn('guided','分步练习 C 卷 '+ico('next'),'ex-link xf-open')+btn('transfer','换题复测 D 卷 '+ico('next'),'ex-link xf-open')}</div>
   <div class="ex-ops">${btn('shuffle',ico('refresh')+'换一套','',doc?'':'disabled')+btn('save',ico('book')+'保存本卷','',doc?'':'disabled')}</div></div>`
  }
  function shelf(){
   const all=history().slice().reverse();
   return `<div class="ex-panel"><div class="ex-label">已存试卷<span>${all.length} 套</span></div><p class="ex-note">用页眉上的卷号找到原卷。打印和保存的试卷都在当前浏览器，批改后可按错题再出一套。</p>
   <div class="ex-list">${all.map(p=>btn('load'+p.code,`<span><b>${isGuided(p)?guidedLetter(p)+" 卷":"卷号"}　${p.code}</b><small>${p.missed?taken(p):p.date}　·　${p.rows.length} 题</small></span><span>${paperResult(p)} ${ico('next')}</span>`,'ex-history '+(p.code===doc?.code?'ex-cur':''))).join('')||'<p class="ex-note">还没有保存的试卷。</p>'}</div>
   <div class="xr-samples"><span>按卷号打开固定样卷</span>${btn('short','6 题 A · 1PD9PZT','ex-link')+btn('second','6 题 B · 0T448CA','ex-link')+btn('guided','分步 C · '+code(guidedRows),'ex-link')+btn('transfer','复测 D · '+code(transferRows),'ex-link')+btn('sample','12 题 · 1SING59','ex-link')}</div>
   ${partButton(doc)}${reviewItems(doc).length?btn('review',ico('play')+'错题订正 · '+reviewTasks(doc).length+taskUnit(doc),doc.partMarks?'':'ex-main'):''}${!doc?btn('make','去出卷','ex-main'):doc.partMarks||doc.partDraft?'':btn('mark',paperDateToCheck(doc)?'核对作答日期':isGuided(doc)?'按整题快速批改':'录入或修改错题',reviewItems(doc).length||isGuided(doc)?'':'ex-main')}</div>`
  }
  function grade(){
   const n=reviewItems(doc).length;
   return `<div class="ex-panel xp-grade"><div class="ex-label">批改纸卷 ${isGuided(doc)?btn('parts','切换为逐小问批改 '+ico('next'),'ex-link'):'<span>卷号 '+doc.code+'</span>'}</div>
    <label class="xp-date">作答日期<input type="date" data-taken required min="1000-01-01" max="${day()}" value="${dateField}"></label>
    <p class="ex-note">${paperDateToCheck(doc)?'原批改已保留，请核对作答日期。':doc.missed&&!doc.helped?'旧卷未记录提示情况，请补选。':'只标做错和提示后做对的题，可选卡住的步骤。'}其余按独立做对记录。${doc.rows.length>=6?'提示后对不扣分，错题扣整题分。':'小练习按题数记录。'}</p>
    <div class="ex-list">${doc.rows.map(([id],j)=>`<div class="ex-row xp-mark"><b>${j+1}</b><span>${isGuided(doc)?question(...doc.rows[j]).title:labels[id]}${scores[doc.rows.length]?`<small> ${scores[doc.rows.length][j]} 分</small>`:''}</span>
     <label><input type="checkbox" data-miss="${j}" aria-label="第 ${j+1} 题做错" ${marks.has(j)?'checked':''}>做错</label>
     <label><input type="checkbox" data-helped="${j}" aria-label="第 ${j+1} 题提示后对" ${helped.has(j)?'checked':''}>提示后对</label></div>
     <div data-step-host="${j}" ${marks.has(j)||helped.has(j)?'':'hidden'}>${focusSelect(doc.rows[j],j,focusDraft[j])}</div>`).join('')}</div>
    <div class="ex-label ex-amount"></div><div class="ex-ops">${btn('shelf','返回')+btn('record','保存批改','ex-main')}</div>
    ${n?btn('review',ico('play')+'错题订正 · 听讲解、换题自测','ex-main')+btn('retry',(doc.helped?.length?'按需巩固的题再出卷':'只用本卷错题再出卷')+' '+ico('arrow'),'ex-link'):''}</div>`
  }
  function totals(){
   if(el('amount'))el('amount').textContent='独立对 '+(doc.rows.length-marks.size-helped.size)+'　提示后对 '+helped.size+'　错 '+marks.size+(doc.rows.length>=6?'　估分 '+points(doc,Array.from(marks))+' 分':'')
  }
  const observer=new ResizeObserver(scale);
  function draw(keep=false,focus=''){
   observer.disconnect();release?.();release=null;
   if(view==='parts'||view==='partResult'){
    modal.innerHTML=view==='parts'?partEditor(doc,draft,btn):partResults(doc,btn);
    if(!stack.querySelector('.ex-page')||stack.dataset.grading!==doc.code)layout(stack,doc,false);
    stack.dataset.grading=doc.code;
    if(focus)modal.querySelector(focus)?.focus({preventScroll:true});
    return
   }
   delete stack.dataset.grading;
   if(view==='review'){
    modal.innerHTML=`<div class="ex-bar xr-bar"><h2 id="ex-heading">${ico('book')}错题订正</h2>
     ${summaryDoc?btn('partBack',ico('prev')+'批改结果'):fromPlan?btn('resume',ico('prev')+'纸卷复测'):btn('shelf',ico('prev')+'我的试卷')}<span>卷号　${doc.code}</span>
     ${btn('print',ico('print')+'打印订正单','xr-print')}${btn('close',ico('close'),'ex-x','aria-label="关闭订正"')}</div>
     <div class="xr-desk"></div>`;
    layout(stack,doc,false,true);
    release=mountReview(modal.querySelector('.xr-desk'),doc,()=>{const ok=remember();data=profile();return ok},focusItem);return
   }
   const scroll=keep?el('list')?.scrollTop||0:0;
   const count=history().length;
   modal.innerHTML=`<div class="ex-bar"><h2 id="ex-heading">${ico('file')}易错题出卷</h2>
    ${segment('make','选题出卷',view==='make')+segment('shelf','我的试卷'+(count?'（'+count+'）':''),view==='grade'||view==='shelf')+segment('schedule','纸卷复测',view==='plan')}
    ${btn('close',ico('close'),'ex-x','aria-label="关闭出卷"')}</div>
    <div class="ex-columns">${view==='partPractice'?practicePanel():view==='plan'?schedulePanel(plan,chosen,btn,doc):view==='make'?(doc&&isGuided(doc)?guidedMenu():options()):view==='grade'?grade():shelf()}
    <section class="ex-preview"><div class="ex-tools">${doc?`<div class="ex-seg">${segment('student','学生卷',!keys)+segment('answers','答案与解析',keys)}</div>
     <span>${doc.rows.length} 题　·　A4 纵向</span>${btn('zoom',ico('wide')+(zoom?'整页':'放大'),'ex-link')}`:''}</div>
    <div class="ex-window">${doc?'<div class="ex-holder"></div>':view==='plan'?'<p>从左侧勾选 1 至 6 个考点，即可预览复测练习。</p>':'<p>请先选择要练习的考点。</p>'}</div>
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
   if(view==='parts'||view==='partResult')return;
   if(view==='review'){bcSession?.pause();return}
   if(doc){const ok=remember();message(ok?'已存入“我的试卷”':'暂时无法保存，请保留本页')}
  }
  modal.onchange=e=>{
   const f=e.target;
   if(f.hasAttribute('data-parts-date')){if(f.validity.valid)keepDraft();return}
   if(f.hasAttribute('data-topic')){
    const id=+f.dataset.topic;
    manual=f.checked?[...manual,id]:manual.filter(x=>x!==id);
    if(manual.length>size)size+=6;
    choose();draw(true,'[data-topic="'+id+'"]')
   }else if(f.hasAttribute('data-scheduled')){
    const i=+f.dataset.scheduled;
    chosen=f.checked?[...chosen,i]:chosen.filter(v=>v!==i);
    loadPlan(false);draw(true,'[data-scheduled="'+i+'"]')
   }else if(f.hasAttribute('data-taken'))dateField=f.value;
   else if(f.hasAttribute('data-focus-step')){
    const j=+f.dataset.focusStep;
    if(f.value)focusDraft[j]=f.value;else delete focusDraft[j];
    modal.querySelectorAll('[data-ex=retry],[data-ex=review]').forEach(b=>b.hidden=true)
   }else if(f.matches('[data-miss],[data-helped]')){
    const wrong=f.hasAttribute('data-miss'),j=+(f.dataset.miss??f.dataset.helped);
    const current=wrong?marks:helped,other=wrong?helped:marks;
    if(f.checked){
     current.add(j);other.delete(j);
     modal.querySelector('[data-'+(wrong?'helped':'miss')+'="'+j+'"]').checked=false
    }else current.delete(j);
    const host=modal.querySelector('[data-step-host="'+j+'"]');
    host.hidden=!marks.has(j)&&!helped.has(j);
    if(f.checked){
     jump(j);
     if(host.firstElementChild)host.scrollIntoView({block:'nearest'})
    }
    totals();modal.querySelectorAll('[data-ex=retry],[data-ex=review]').forEach(b=>b.hidden=true)
   }
  };
  function jump(j){
   const cell=stack.querySelectorAll('.ex-cell')[j];
   at=[...stack.children].indexOf(cell.closest('.ex-page'));page();
   const item=el('holder').querySelectorAll('.ex-cell')[[...cell.parentNode.children].indexOf(cell)];
   item.classList.add('xf-current');
   if(zoom)item.scrollIntoView({block:'nearest'})
  }
  modal.onclick=e=>{
   const t=e.target.closest('[data-ex]');if(!t||t.disabled)return;
   const a=t.dataset.ex;notice='';
   if(a==='close'){modal.close();return}
   if(a==='parts'||a.startsWith('part')){partCmd(a);return}
   if(a==='prev'||a==='next'){at+=a==='prev'?-1:1;page();return}
   if(a==='print'){rememberPrint();window.print();return}
   summaryDoc=null;
   if(a==='resume'&&plan.today===day()){
    plan=revisionPlan();view='plan';doc=planDraft;planDraft=null;keys=false;at=0;draw();return
   }
   if(a==='schedule'||a==='resume'||a==='suggest'){loadPlan();draw();return}
   if(a==='none'||a==='vary'){
    if(a==='none')chosen=[];else version++;
    loadPlan(false,a==='vary');draw(true);return
   }
   if(a.startsWith('explain')){
    const w=plan.items.find(w=>w.i===+a.slice(7)),saved=history().find(p=>p.code===w?.code);
    if(!saved||!reviewItems(saved).includes(w.j))return;
    const matches=tasksAt(saved,w.j).filter(t=>w.t==null||w.t===t);
    fromPlan=true;focusItem=matches.find(t=>['miss','new'].includes(taskStatus(saved,t)))??matches[0];planDraft=doc;doc=saved;view='review';draw();return
   }
   if(a.startsWith('jump')){jump(+a.slice(4));return}
   if(a==='short'||a==='second'||a==='guided'||a==='transfer'||a==='sample'){fixedSet(a);draw();return}
   if(a==='student'||a==='answers'){keys=a==='answers';at=0}
   else if(a==='zoom')zoom=!zoom;
   else if(a==='shelf'||a==='save'){
    if(a==='save'){const ok=remember();notice=ok?'本卷已保存':'暂时无法保存，请保留本页'}
    const all=history();if(!all.some(p=>p.code===doc?.code)){doc=all.at(-1)||null;at=0}
    keys=false;view='shelf'
   }else if(a.startsWith('load')){
    doc=history().find(p=>p.code===a.slice(4));keys=false;at=0
   }else if(a==='review'){
    if(!reviewItems(doc).length)return;
    fromPlan=false;focusItem=null;view='review';at=0
   }else if(a==='mark'){
    view='grade';keys=true;focusDraft={...doc.focus};marks=new Set(doc.missed||[]);helped=new Set(doc.helped||[]);dateField=doc.missed?taken(doc):day();at=0
   }else if(a==='record'){
    const input=modal.querySelector('[data-taken]');
    if(!input.reportValidity())return;
    dateField=input.value;
    const rechecks=Object.fromEntries(Object.entries(doc.rechecks||{}).filter(([j])=>marks.has(+j)||helped.has(+j)));
    const focus=Object.fromEntries(Object.entries(focusDraft).filter(([j])=>marks.has(+j)||helped.has(+j)));
    doc={...doc,focus,missed:[...marks].sort((a,b)=>a-b),rechecks,helped:[...helped].sort((a,b)=>a-b),taken:dateField,graded:doc.graded||Date.now()};
    const ok=remember();notice=ok?'批改已保存，下次推荐会参考本卷':'暂时无法保存，请保留本页';data=profile()
   }else{
    if(a==='retry'){
     targets={};
     for(const j of reviewItems(doc))if(doc.focus?.[j])targets[doc.rows[j][0]]??=stepsAt(doc,j);
     manual=[...new Set(reviewItems(doc).map(k=>doc.rows[k][0]))];size=manual.length<=6?6:manual.length<=12?12:18;
     mode='manual';batch++
    }else if(a==='make'){
     if(view==='make'&&(!doc||!isGuided(doc)))return;
     targets={};
     mode='auto';data=profile();batch=history().length;size=12
    }else if(a==='manual'){if(mode!=='manual')manual=[...new Set(selected().slice(0,size))];mode='manual'}
    else if(a==='auto'||a==='marked'){mode=a;targets={}}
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
   release?.();observer.disconnect();window.removeEventListener('beforeprint',rememberPrint);window.removeEventListener('hashchange',close);
   modal.remove();stack.remove();document.body.classList.remove('ex-open');

   if(originRoute===location.hash&&/^#(report|overview|learn|plan|log)$/.test(originRoute)){
    const top=window.scrollY,expanded=Array.from(app.querySelectorAll('details'),d=>d.open);
    const focusKey=['papersOpen','exOpen','planOpen','partCode','reviewCode'].find(k=>trigger?.dataset?.[k]!==undefined);
    render();
    app.querySelectorAll('details').forEach((d,j)=>{if(expanded[j])d.open=true});
    const target=focusKey&&Array.from(app.querySelectorAll('button')).find(b=>b.dataset[focusKey]===trigger.dataset[focusKey]);
    (target||app).focus({preventScroll:true});window.scrollTo(0,top)
   }
  };

  const saved=sample!=='shelf'&&history().find(p=>p.code===reviewCode&&(sample==='result'?p.partMarks:reviewItems(p).length));
  if(saved){view=sample==='result'?'partResult':'review';doc=saved;if(reviewTask!==null&&reviewTasks(saved).includes(reviewTask))focusItem=reviewTask}
  else if(sample==='shelf'){view='shelf';doc=history().find(p=>p.code===reviewCode)||history().at(-1)||null}
  else if(sample==='plan')loadPlan();
  else if(sample)fixedSet(sample);
  else choose();
  function fixedSet(kind){
   view='make';keys=false;at=0;
   targets={};
   if(kind==='guided'||kind==='transfer'){
    const rows=kind==='guided'?guidedRows:transferRows;
    size=6;mode='manual';manual=guidedRows.map(r=>r[0]);batch=history().length;
    const c=code(rows);
    doc=history().find(v=>v.code===c)||{rows,code:c,date:day(),missed:null};return
   }
   const short=kind==='short'||kind==='second';size=short?6:12;mode=short?'manual':'marked';
   manual=short?(kind==='second'?shortB:shortA).slice():[];batch=short?1:0;
   doc=create(short?manual:spread,size,batch);
   doc=history().find(v=>v.code===doc.code)||doc
  }
  document.body.append(modal,stack);modal.showModal();document.body.classList.add('ex-open');
  window.addEventListener('beforeprint',rememberPrint);window.addEventListener('hashchange',close);draw()
 }
 const launch=()=>`<button class="btn ex-launch" data-ex-open type="button">${ico('print')}易错题出卷</button>`;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-review-code]'),part=e.target.closest('[data-part-code]');if(part)open('result',part.dataset.partCode);else if(b)open('',b.dataset.reviewCode,b.hasAttribute('data-review-task')?Number(b.dataset.reviewTask):null);else if(e.target.closest('[data-papers-open]'))open('shelf',e.target.closest('[data-papers-open]').dataset.papersOpen);else if(e.target.closest('[data-plan-open]'))open('plan');else if(e.target.closest('[data-ex-open]'))open()});
 return {open,launch,reportLine,revisionPlan,makeRevision,paperPlanLink,valid,history,paperDateToCheck,profile,question,create,paperHTML,recommend,points,probe,verdict,reviewStatus,filmsFor,focusOptions,focusProbe,focusFilms,focusSteps,reviewTasks,taskStatus,taskKey,taskHelp,partNo,taskLabel,paperResult,partSummary,compareParts,finishParts}
})();
