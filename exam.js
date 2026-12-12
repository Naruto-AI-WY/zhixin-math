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
 function attempts(p,j){return p.rechecks?.[j]||[]}
 function reviewStatus(p,j){
  const log=attempts(p,j),last=log.at(-1);
  if(!last)return 'new';
  if(!last.ok)return 'miss';
  return log.at(-2)?.turn===last.turn?'fixed':'first'
 }
 function reviewCount(p,status){return reviewItems(p).filter(j=>reviewStatus(p,j)===status).length}
 // Legacy papers have no rechecks. Recompute outcomes when restoring a backup.
 function checkReview(p,recompute=false){
  const notes=p.rechecks;
  if(notes===undefined)return true;
  return !!notes&&typeof notes==='object'&&!Array.isArray(notes)&&Object.entries(notes).every(([j,log])=>
   reviewItems(p).includes(+j)&&String(+j)===j&&Array.isArray(log)&&log.every((a,k)=>{
    const prev=log[k-1];
    return !!a&&a.turn===(prev?prev.turn+Number(prev.ok):0)&&Number.isSafeInteger(a.at)&&a.at>0&&
     typeof a.ok==='boolean'&&typeof a.value==='string'&&a.value.length>0&&a.value.length<=48&&
     (!recompute||verdict(probe(p.rows[j],a.turn),a.value).ok===a.ok)
   }))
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
 function validGrade(p){
  if(p.taken!==undefined&&(!realDate(p.taken)||p.missed===null))return false;
  const h=p.helped;
  return h===undefined||p.missed!==null&&Array.isArray(h)&&new Set(h).size===h.length&&
   h.every(j=>Number.isInteger(j)&&j>=0&&j<p.rows.length&&!p.missed.includes(j))
 }
 function paperResult(p){
  if(!p.missed)return '待批改';
  if(p.rows.length<6)return '独立 '+(p.rows.length-reviewItems(p).length)+' / '+p.rows.length;
  return points(p)+' 分'
 }
 function revisionPlan(papers=history(),today=day()){
  const work=new Map();
  const get=i=>{
   if(!work.has(i))work.set(i,{i,stage:0,due:'',kind:'new',last:'',seen:new Set(),order:work.size});
   return work.get(i)
  };
  [...shortA,...shortB].forEach(get);
  const ordered=papers.filter(p=>p.missed!==null&&taken(p)<=today)
   .sort((a,b)=>taken(a).localeCompare(taken(b))||a.graded-b.graded);
  for(const p of ordered){
   const date=taken(p);
   for(const i of new Set(p.rows.map(row=>row[0]))){
    if(i===27)continue;
    const w=get(i),indices=p.rows.flatMap(([id],j)=>id===i?[j]:[]);
    const miss=indices.filter(j=>p.missed.includes(j)),help=indices.filter(j=>p.helped?.includes(j));
    const attempts=indices.map(j=>keyOf(question(...p.rows[j])));
    const novel=attempts.some(k=>!w.seen.has(k));
    attempts.forEach(k=>w.seen.add(k));
    if(miss.length||help.length){
     const focus=miss.concat(help);
     const j=focus.find(k=>['miss','new'].includes(reviewStatus(p,k)))??focus[0];
     const next={stage:0,kind:miss.length?'wrong':'help',due:addDays(date,1),last:date,code:p.code,j,review:reviewStatus(p,j)};
     // A second paper on the same day must not mask a wrong answer.
     if(!(w.last===date&&w.kind==='wrong'&&!miss.length))Object.assign(w,next);
     continue
    }
    if(!p.helped){
     if(w.kind==='new')Object.assign(w,{kind:'legacy',last:date,code:p.code});
     continue
    }
    if(w.stage===3||w.due>date||w.last===date||!novel)continue;
    const stage=w.stage+1;
    Object.assign(w,{stage,kind:'independent',last:date,due:stage===3?'':addDays(date,stage===1?2:7),code:p.code,j:null})
   }
  }
  const items=Array.from(work.values());
  for(const w of items){
   w.group=w.stage===3?'passed':!w.due?'initial':w.due>today?'later':'ready';
   w.explain=w.group==='later'&&w.stage===0&&['miss','new'].includes(w.review);
   w.label=w.kind==='new'?'还没有纸卷记录':w.kind==='legacy'?'旧卷未记录是否提示':
    w.kind==='wrong'||w.kind==='help'?(w.kind==='wrong'?'做错':'提示后对')+(['fixed','first'].includes(w.review)?' · 已自测':' · 可听讲解'):
    w.stage===1?'独立做对 · 隔两天测':w.stage===2?'换题通过 · 隔周测':'隔周复测通过'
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
 function makeRevision(plan,pick,version,previous=[]){
  if(!pick.length)return null;
  const prior=history().flatMap(p=>p.rows).concat(previous),rows=[];
  for(const i of pick){
   const used=prior.filter(([id])=>id===i).map(r=>question(...r)),last=used.at(-1);
   if(!used.length&&!version){rows.push([i,starter[i]==null?i:starter[i]+7]);continue}
   const known=plan.items.find(w=>w.i===i).seen,waiting=new Set(used.map(keyOf));
   let best=-1,chosen;
   for(let z=0;z<360;z++){
    const s=((starter[i]??i)+7*(1+version+used.length)+z)%1000000,q=question(i,s),key=keyOf(q);
    const fresh=!last||(i===16?q.answer!==last.answer:s%3!==last.s%3);
    const score=8*Number(!known.has(key))+4*Number(!waiting.has(key))+2*Number(!last||key!==keyOf(last))+Number(fresh);
    if(score>best){chosen=[i,s];best=score}
    if(best===15)break
   }
   rows.push(chosen)
  }
  rows.sort((a,b)=>question(...a).type-question(...b).type||spread.indexOf(a[0])-spread.indexOf(b[0])||a[0]-b[0]);
  return {rows,code:code(rows),date:day(),missed:null}
 }
 function schedulePanel(plan,chosen,btn){
  const n=chosen.length,when=plan.later[0]?.due,summary=plan.ready.length?'今天有 '+plan.ready.length+' 个考点到期，先测更早到期的。':plan.explain.length?'先点「订正」听讲解，明天再测。'+(plan.initial.length?'今天可另练未测考点。':''):plan.initial.length?'今天没有到期题，先从待测考点里选。':when?'今天没有到期题，下次在 '+md(when)+'。':'本轮已完成，可自选考点再练。';
  const head={explain:'先订正，明天再测',ready:'今天可复测',initial:'待首次独立验证',later:'接下来',passed:'已通过隔周复测'};
  function line(w,j){
   const active=chosen.includes(w.i),disabled=n>=6&&!active;
   const link=w.kind==='wrong'||w.kind==='help';
   const stamp=w.group==='ready'?(w.due===plan.today?'今天':'已到期'):w.group==='later'?md(w.due):w.last?md(w.last):'';
   const prev=plan.items[j-1];
   return (w.group!==prev?.group||w.explain!==prev?.explain?`<h3>${head[w.explain?'explain':w.group]}</h3>`:'')+`<div class="xp-row"><label title="${w.last?md(w.last)+' · 卷号 '+w.code:'月考第 '+w.i+' 题'}">
    <input type="checkbox" data-scheduled="${w.i}" ${active?'checked':''} ${disabled?'disabled':''}><span><b>${w.i}　${labels[w.i]}</b><small>${w.label}</small></span>
    <time>${stamp}</time></label>${link?btn('explain'+w.i,'订正','ex-link','aria-label="订正月考第 '+w.i+' 题对应的练习"'):''}</div>`
  }
  return `<div class="ex-panel xp-panel">
   <div class="ex-label">${md(plan.today)}　纸卷复测 <span>隔周通过 ${plan.passed.length} / ${plan.items.length}</span></div>
   <p class="ex-note">${summary}每个考点出 1 道新题。</p>
   <div class="ex-label">已选 ${n} / 6 <span>${btn('suggest','按建议选','ex-link')}${btn('none','清空','ex-link')}</span></div>
   <div class="ex-list" aria-label="按月考题号选择复测考点">${plan.items.map(line).join('')}</div>
   <p class="ex-note">做错或用过提示，次日再试。独立做对，隔 2 天换题，再做对隔 7 天测。提前答对或重做原题不提前通过。</p>
   <div class="ex-ops">${btn('vary',ico('refresh')+'换一套','',n?'':'disabled')+btn('save',ico('book')+'保存本卷','',n?'':'disabled')}</div></div>`
 }


 // The child explains a method before the adult reveals the printed answer.
 function askAfter(q){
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
   17:q.s%3===1?'如果只装两盏灯，中间有几段？':'先摆两个，你能指出哪条边只需要数一次吗？',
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
  return !!p&&Array.isArray(p.rows)&&[1,2,3,4,5,6,12,18].includes(p.rows.length)&&p.rows.every(x=>Array.isArray(x)&&x.length===2&&Number.isInteger(x[0])&&x[0]>=1&&x[0]<=27&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<1000000)&&
   typeof p.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&p.code===code(p.rows)&&(p.missed===null||Array.isArray(p.missed)&&new Set(p.missed).size===p.missed.length&&p.missed.every(j=>Number.isInteger(j)&&j>=0&&j<p.rows.length)&&Number.isSafeInteger(p.graded)&&p.graded>0)&&validGrade(p)&&checkReview(p,recompute)
 }
 const history=()=>Array.isArray(state.papers)?state.papers.filter(p=>valid(p)):[];
 const points=(p,missed=p.missed)=>p.rows.length<6?null:100-missed.reduce((t,k)=>t+scores[p.rows.length][k],0);
 function profile(){
  const saved=history().filter(x=>x.missed!==null).sort((a,b)=>taken(a).localeCompare(taken(b))||a.graded-b.graded);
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
   const old=errors,tests=[];let rechecked=false,assisted=false;
   for(const p of saved){
    const marks=p.rows.flatMap(([id],j)=>id===i?[!p.missed.includes(j)]:[]);
    if(marks.length){
     assisted=p.helped?.some(j=>p.rows[j][0]===i)||false;
     tests.push(marks.every(Boolean));errors+=marks.filter(v=>!v).length;
     const missed=p.missed.filter(j=>p.rows[j][0]===i);
     rechecked=missed.length>0&&missed.every(j=>reviewStatus(p,j)==='first')
    }
   }
   const paperMiss=tests.at(-1)===false,corrected=tests.at(-1)===true;
   const priority=paperMiss&&!rechecked?500:assisted?420:unresolved?400:old&&!corrected?300:help&&!corrected?200:errors?120:spread.includes(i)?(passed||corrected?35:90):0;
   const reason=paperMiss&&!rechecked?'纸卷有错':assisted?'纸卷用过提示':unresolved?('待订正 · 错 '+errors+' 次'):rechecked?'换题首答正确':old&&!corrected?'订正后复测':help&&!corrected?'用过提示':corrected?'纸卷已对':errors?'曾错 '+errors+' 次':passed?'已有练习':i===26?'空白待核':spread.includes(i)?'月考圈题':i===27?'仅自选':'可加练';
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
  const done=history().filter(p=>p.missed!==null).sort((a,b)=>taken(b).localeCompare(taken(a))||b.graded-a.graded);
  if(!done.length)return '';
  const last=done[0],topics=[...new Set(reviewItems(last).map(j=>last.rows[j][0]))];
  const action=topics.length?`<br>换题首答正确 ${reviewCount(last,'first')} 题，提示后改对 ${reviewCount(last,'fixed')} 题，待继续 ${reviewCount(last,'miss')+reviewCount(last,'new')} 题　<button type="button" class="btn flat" data-review-code="${last.code}">继续订正 ${ico('arrow')}</button>`:'';
  return `<p class="ex-report">已批改 ${done.length} 套纸卷　·　最近一套 ${last.code}　·　${last.rows.length<6?paperResult(last):"估分 "+points(last)+" / 100"}　·　做错 ${last.missed.length} 题${last.helped?"　提示后对 "+last.helped.length+" 题":"　提示情况未记录"}<br>${topics.length?'需巩固的月考考点　'+topics.map(i=>`<a href="#paper/${i}">第 ${i} 题 · ${labels[i]}</a>`).join('　'):'这套卷全部答对，隔几天可再换一套复测。'}${action}</p>`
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
  const math=t=>sheetMath.html(String(t));
  const opts=q.choices?`<div class="ex-options ${q.choices.some(c=>c.length>15||/[\u4e00-\u9fff]{5}/.test(c))?'ex-long':''}">${q.choices.map((s,l)=>`<div><b>${'ABCD'[l]}.</b> ${math(s)}</div>`).join('')}</div>`:'';
  const space=blank&&q.type===1&&!q.inline?'<div class="ex-blank"></div>':'';
  return `<div class="ex-txt">${q.figure||''}<div class="ex-body">${q.q.split('□').map(math).join('<span class="ex-box" aria-label="填空"></span>')}${q.choices?'（　　　）':''}</div>${opts}${q.axis||''}${space}</div>`
 }
 function paperHTML(p,key=false){
  const topics=p.rows.map(row=>question(...row)),types=[...new Set(topics.map(q=>q.type))];
  const small=topics.length<6,second=p.code==='0T448CA';
  const prefix=(key?'参考答案与解析':small?'数学复测练习':'数学易错题专项卷')+(second?' · B 卷':'');
  const rows=topics.map((q,j)=>{
   const title=!key&&topics[j-1]?.type!==q.type?'一二三四'[types.indexOf(q.type)]+'、'+section[q.type]+(q.type===2?'　<span>写出必要的计算过程</span>':''):'';
   const note=second||topics.length<=3?retestNote(q,key,topics.length<=3):'';
   return renderQuestion(q,j,scores[topics.length]?.[j],key,title,note)
  });
  const num=rows.length;
  const pages=[];
  for(let n=0;n<num;n+=6){
   const first=n===0;
   pages.push(`<article class="ex-page ${key?'ex-key':''}${small?' xp-mini':''}${second?' xp-second':''}${topics.length<=3?' xp-note':''}">
    <div class="ex-kicker"><b>知新　/　上海预初数学</b><span>六年级第一学期　·　12 月月考复习</span><span>卷号　${p.code}</span></div>
    <div class="ex-title"><strong>${prefix}</strong>${!key&&first&&small?'<div>姓名 <i></i>　日期 <i></i></div>':!key&&first?'<div>姓名 <i></i>　日期 <i></i>　得分 <i></i></div>':`<small>第 ${n+1} 至 ${Math.min(n+6,num)} 题</small>`}</div>
    <div class="ex-sub">${key?'按题号核对，等值且符合题意的其他写法也可得分。':'全卷 '+num+' 题　　'+(small?'按题记录　　':'满分 100 分　　')+'建议用时 '+minutes[num]+' 分钟　　请独立完成，分数要约到最简。'}</div>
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
  const cap=list.clientHeight-18;
  stack.classList.add('ex-measuring');
  const measure=()=>cells.map(c=>Math.ceil(c.getBoundingClientRect().height)+1);
  let heights=measure();
  const total=arr=>arr.reduce((a,b)=>a+b,0);
  if(!key&&!correction&&cells.length===6&&total(heights)>cap){
   first.classList.add('xr-short');
   const small=measure();
   if(total(small)<=cap){heights=small;template.classList.add('xr-short')}
  }
  stack.classList.remove('ex-measuring');
  const n=cells.length,dp=[];
  dp[n]={pages:0,cost:0};
  for(let i=n-1;i>=0;i--){
   let h=0;
   for(let j=i+1;j<=n&&j<=i+(correction?3:key?6:8);j++){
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
   return `<section class="ex-cell"><div class="ex-content"><b class="ex-no">${j+1}.</b>${questionText(q,false)}</div>
    <div class="xr-write">重新解答</div><div class="xr-line">我下次会先检查</div></section>`
  });
  return `<article class="ex-page xr-paper">
    <div class="ex-kicker"><b>知新　/　上海预初数学</b><span>六年级第一学期　·　12 月月考复习</span><span>卷号　${p.code}</span></div>
    <div class="ex-title"><strong>数学${p.helped?.length?'巩固练习':'错题订正'}单</strong><div>姓名 <i></i>　日期 <i></i></div></div>
    <div class="ex-sub">保留专项卷题号　·　共 ${cells.length} 题　　先独立重做，再写一写怎样避免同样的错误。</div>
    <div class="ex-items">${cells.join('')}</div>
    <div class="ex-bottom"><span>订正后，打开「我的试卷」，按卷号找到本卷，换道新题试一试。</span><span></span></div>
   </article>`
 }
 const rvText={new:'待自测',miss:'再想想',fixed:'提示后改对',first:'换题首答正确'};
 function mountReview(host,p,saveProgress,target){
  const exit=host.closest('dialog').querySelector('[data-ex=resume],[data-ex=shelf]');
  const backLabel=exit.dataset.ex==='resume'?'返回纸卷复测':'返回我的试卷';
  const list=reviewItems(p),math=t=>sheetMath.html(String(t));
  const pending=j=>['miss','new'].includes(reviewStatus(p,j));
  let active=list.includes(target)?target:list.find(pending)??list[0],tab='watch',track=0;
  const relaunch=new Set(),drafts=new Map();
  const $r=sel=>host.querySelector(sel);
  const button=(k,label,cls='',attrs='')=>`<button type="button" data-rv="${k}" class="${cls}" ${attrs}>${label}</button>`;
  const result=()=>reviewStatus(p,active);
  host.innerHTML=`<div class="xr-pick"><b>${p.helped?.length?'待巩固':'错题'}</b><div class="xr-list" aria-label="选择专项卷题号"></div><span class="xr-count"></span></div>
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
    const status=reviewStatus(p,j);
    return button('item'+j,`${j+1}${status==='first'?ico('check'):status==='fixed'?'<small>改对</small>':status==='miss'?'<small>再试</small>':''}`,'xr-n xr-'+status,
     `title="第 ${j+1} 题 · ${labels[p.rows[j][0]]} · ${rvText[status]}" aria-label="第 ${j+1} 题，${rvText[status]}" aria-pressed="${active===j}"`)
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
   const row=p.rows[active],q=question(...row);
   const title=`<div class="xr-meta">专项卷第 ${active+1} 题　·　${p.helped?.includes(active)?'提示后对':'做错'} <span>对应月考第 ${q.id} 题</span></div>`;
   const reflect=q.id===10&&q.s%3===1?'把几分之几小时换成分钟，一整小时要按多少分钟来算？':q.id===6&&q.s%3===1?'没有上车的那些人，算在开走的车里吗？':q.id===6?'想象把最后的空位补齐，原来的组数会不会变？':reflectOn[q.id];
   $r('.xr-original').innerHTML=title+`<h3>${labels[q.id]}</h3>${questionText(q,false)}
    <div class="xr-think"><b>先在纸上改一遍</b><div>${math(reflect)}</div></div>
    <details class="xr-reveal"><summary>核对原题解法</summary><strong>${math(q.answer)}</strong><div>${math(q.why)}</div></details>`;
   $r('.xr-original').scrollTop=0
  }
  function focusAction(){
   ($r('.xr-task input')||$r('.xr-task button')||$r('.xr-actions button')||$r('[data-rv=quiz]'))?.focus({preventScroll:true})
  }
  function quiz(){
   const log=attempts(p,active),last=log.at(-1),fresh=relaunch.has(active);
   const shown=fresh?null:last,turn=(last?.turn||0)+Number(fresh),q=probe(p.rows[active],turn);
   const ok=shown?.ok,status=result();
   const incorrect=shown&&!ok,reply=v=>q.opts?q.opts[+v]:sheetMath.answer(v);
   const form=q.opts?`<div class="xr-options">${q.opts.map((v,j)=>button('choose'+j,math(v),incorrect&&+shown.value===j?'xr-error':'')).join('')}</div>`:
    `<form><div class="xr-entry"><input name="value" aria-label="填写答案" maxlength="48" autocomplete="off" spellcheck="false" placeholder="填写答案，不写单位"><button class="ex-main" type="submit">核对答案</button></div>
     <div class="xr-format" aria-live="polite">分数用 / 输入，整数与分数之间留空格。</div></form>`;
   const done=ok?`<div class="xr-good"><b>${ico('check')} ${rvText[status]}　${math(reply(shown.value))}</b><div>${math(q.why)}</div></div>
     <div class="xr-actions">${button('again',ico('refresh')+'再换一题')}${list.some(j=>pending(j))?button('pending','下一道待订正题 '+ico('arrow'),'ex-main'):button('finish',backLabel,'ex-main')}</div>`:'';
   const tip=incorrect?`<div class="xr-cue"><b>刚才填了 ${math(reply(shown.value))}，再想一步</b><div>${math(verdict(q,shown.value).hint||probeHint(p.rows[active],turn,shown.value,q))}</div></div>
    <details class="xr-reveal"><summary>还是不明白，看看解法</summary>${math(q.why)}<div>答案　${math(reply(q.ans))}</div></details>`:'';
   $r('.xr-body').innerHTML=`<div class="xr-task"><small>${fresh||!shown?'换个情境，试着自己做':ok?'这一题做对了':'改一改，再试一次'}</small>
    <div class="xr-q">${q.figure||''}${q.q.split('□').map(math).join('<span class="ex-box" aria-label="填空"></span>')}</div>
    ${ok?'':form}${done}${tip}<div class="xr-alert" role="alert"></div></div>`;
   const formEl=$r('.xr-task form'),input=formEl?.elements.value;
   function submit(value){
    const check=verdict(q,value);
    if(check.error){$r('.xr-alert').textContent=check.error;input?.focus();return}
    const entry={turn,value,ok:check.ok,at:Date.now()};
    (p.rechecks??={})[active]=[...log,entry];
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
   const ids=filmsFor(p.rows[active]);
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


 function open(sample='',reviewCode=''){
  if(document.querySelector('.ex-dialog[open]'))return;
  paperReader.pause();bcSession?.pause();stop(false);stopGapVoice();
  const modal=document.createElement('dialog'),stack=document.createElement('div');
  stack.className='ex-stack';stack.setAttribute('aria-hidden','true');
  modal.className='ex-dialog';modal.setAttribute('aria-labelledby','ex-heading');
  const btn=(id,txt,cls='',attr='')=>`<button type="button" data-ex="${id}" class="${cls}" ${attr}>${txt}</button>`;
  let data=profile(),size=12,mode='auto',manual=[],batch=history().length,doc=null,keys=false,at=0,zoom=false,view='make',marks=new Set(),notice='';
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
   <div class="ex-list">${all.map(p=>btn('load'+p.code,`<span><b>卷号　${p.code}</b><small>${p.missed?taken(p):p.date}　·　${p.rows.length} 题</small></span><span>${paperResult(p)} ${ico('next')}</span>`,'ex-history '+(p.code===doc?.code?'ex-cur':''))).join('')||'<p class="ex-note">还没有保存的试卷。</p>'}</div>
   <div class="xr-samples"><span>按卷号打开固定样卷</span>${btn('short','6 题 A · 1PD9PZT','ex-link')+btn('second','6 题 B · 0T448CA','ex-link')+btn('sample','12 题 · 1SING59','ex-link')}</div>
   ${reviewItems(doc).length?btn('review',ico('play')+'错题订正 · '+reviewItems(doc).length+' 题','ex-main'):''}${doc?btn('mark','录入或修改错题',reviewItems(doc).length?'':'ex-main'):btn('make','去出卷','ex-main')}</div>`
  }
  function grade(){
   const n=reviewItems(doc).length;
   return `<div class="ex-panel xp-grade"><div class="ex-label">批改纸卷 <span>卷号 ${doc.code}</span></div>
    <label class="xp-date">作答日期<input type="date" data-taken required max="${day()}" value="${dateField}"></label>
    <p class="ex-note">${doc.missed&&!doc.helped?'旧卷未记录提示情况，请补选。':'只标做错和提示后做对的题。'}其余按独立做对记录。${doc.rows.length>=6?'提示后对不扣分，错题扣整题分。':'小练习按题数记录。'}</p>
    <div class="ex-list">${doc.rows.map(([id],j)=>`<div class="ex-row xp-mark"><b>${j+1}</b><span>${labels[id]}${scores[doc.rows.length]?`<small> ${scores[doc.rows.length][j]} 分</small>`:''}</span>
     <label><input type="checkbox" data-miss="${j}" aria-label="第 ${j+1} 题做错" ${marks.has(j)?'checked':''}>做错</label>
     <label><input type="checkbox" data-helped="${j}" aria-label="第 ${j+1} 题提示后对" ${helped.has(j)?'checked':''}>提示后对</label></div>`).join('')}</div>
    <div class="ex-label ex-amount"></div><div class="ex-ops">${btn('shelf','返回')+btn('record','保存批改','ex-main')}</div>
    ${n?btn('review',ico('play')+'错题订正 · 听讲解、换题自测','ex-main')+btn('retry',(doc.helped?.length?'按需巩固的题再出卷':'只用本卷错题再出卷')+' '+ico('arrow'),'ex-link'):''}</div>`
  }
  function totals(){
   if(el('amount'))el('amount').textContent='独立对 '+(doc.rows.length-marks.size-helped.size)+'　提示后对 '+helped.size+'　错 '+marks.size+(doc.rows.length>=6?'　估分 '+points(doc,Array.from(marks))+' 分':'')
  }
  const observer=new ResizeObserver(scale);
  function draw(keep=false,focus=''){
   observer.disconnect();release?.();release=null;
   if(view==='review'){
    modal.innerHTML=`<div class="ex-bar xr-bar"><h2 id="ex-heading">${ico('book')}错题订正</h2>
     ${fromPlan?btn('resume',ico('prev')+'纸卷复测'):btn('shelf',ico('prev')+'我的试卷')}<span>卷号　${doc.code}</span>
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
    <div class="ex-columns">${view==='plan'?schedulePanel(plan,chosen,btn):view==='make'?options():view==='grade'?grade():shelf()}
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
   if(view==='review'){bcSession?.pause();return}
   if(doc){const ok=remember();message(ok?'已存入“我的试卷”':'暂时无法保存，请保留本页')}
  }
  modal.onchange=e=>{
   const f=e.target;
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
   else if(f.matches('[data-miss],[data-helped]')){
    const wrong=f.hasAttribute('data-miss'),j=+(f.dataset.miss??f.dataset.helped);
    const current=wrong?marks:helped,other=wrong?helped:marks;
    if(f.checked){
     current.add(j);other.delete(j);
     modal.querySelector('[data-'+(wrong?'helped':'miss')+'="'+j+'"]').checked=false
    }else current.delete(j);
    totals();modal.querySelectorAll('[data-ex=retry],[data-ex=review]').forEach(b=>b.hidden=true)
   }
  };
  modal.onclick=e=>{
   const t=e.target.closest('[data-ex]');if(!t||t.disabled)return;
   const a=t.dataset.ex;notice='';
   if(a==='close'){modal.close();return}
   if(a==='prev'||a==='next'){at+=a==='prev'?-1:1;page();return}
   if(a==='print'){rememberPrint();window.print();return}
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
    fromPlan=true;focusItem=w.j;planDraft=doc;doc=saved;view='review';draw();return
   }
   if(a==='short'||a==='second'||a==='sample'){fixedSet(a);draw();return}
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
    view='grade';keys=true;marks=new Set(doc.missed||[]);helped=new Set(doc.helped||[]);dateField=doc.missed?taken(doc):day();at=0
   }else if(a==='record'){
    const input=modal.querySelector('[data-taken]');
    if(!input.reportValidity())return;
    dateField=input.value;
    const rechecks=Object.fromEntries(Object.entries(doc.rechecks||{}).filter(([j])=>marks.has(+j)||helped.has(+j)));
    doc={...doc,missed:[...marks].sort((a,b)=>a-b),rechecks,helped:[...helped].sort((a,b)=>a-b),taken:dateField,graded:doc.graded||Date.now()};
    const ok=remember();notice=ok?'批改已保存，下次推荐会参考本卷':'暂时无法保存，请保留本页';data=profile()
   }else{
    if(a==='retry'){
     manual=[...new Set(reviewItems(doc).map(k=>doc.rows[k][0]))];size=manual.length<=6?6:manual.length<=12?12:18;
     mode='manual';batch++
    }else if(a==='make'){
     if(view==='make')return;
     mode='auto';data=profile();batch=history().length;size=12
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
   release?.();observer.disconnect();window.removeEventListener('beforeprint',rememberPrint);window.removeEventListener('hashchange',close);
   modal.remove();stack.remove();document.body.classList.remove('ex-open');

   if(['#report','#overview','#log','#learn'].includes(location.hash))render()
  };

  const saved=history().find(p=>p.code===reviewCode&&reviewItems(p).length);
  if(saved){view='review';doc=saved}
  else if(sample==='plan')loadPlan();
  else if(sample)fixedSet(sample);
  else choose();
  function fixedSet(kind){
   view='make';keys=false;at=0;
   const short=kind==='short'||kind==='second';size=short?6:12;mode=short?'manual':'marked';
   manual=short?(kind==='second'?shortB:shortA).slice():[];batch=short?1:0;
   doc=create(short?manual:spread,size,batch);
   doc=history().find(v=>v.code===doc.code)||doc
  }
  document.body.append(modal,stack);modal.showModal();document.body.classList.add('ex-open');
  window.addEventListener('beforeprint',rememberPrint);window.addEventListener('hashchange',close);draw()
 }
 const launch=()=>`<button class="btn ex-launch" data-ex-open type="button">${ico('print')}易错题出卷</button>`;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-review-code]');if(b)open('',b.dataset.reviewCode);else if(e.target.closest('[data-plan-open]'))open('plan');else if(e.target.closest('[data-ex-open]'))open()});
 return {open,launch,reportLine,revisionPlan,makeRevision,paperPlanLink,valid,history,profile,question,create,paperHTML,recommend,points,probe,verdict,reviewStatus,filmsFor}
})();
