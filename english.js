// Unit-aligned original English activities. Attempt data lives in the existing family backup.
const englishDesk=(()=>{
 const units=englishCourse.units,source=englishCourse.audio;
 const kinds={read:'课文听读',word:'单词听写',phrase:'词组填空',order:'连词成句',fill:'语法填空',cloze:'短文填空',write:'说一说，写一写'};
 const count={read:2,word:10,phrase:5,order:3,fill:3,cloze:3},total=Object.values(count).reduce((n,v)=>n+v,0);
 const names={read:'读懂语篇',word:'听音拼词',phrase:'搭配运用',order:'组织句子',fill:'语法判断',cloze:'语篇填词'};
 const en=s=>`<span lang="en">${esc(s)}</span>`;
 const hash=(n,mode='read',j=0)=>'english/'+n+'/'+mode+'-'+j;
 const id=(n,mode,j)=>n+'-'+mode+'-'+j;
 const keys=n=>Object.keys(count).flatMap(mode=>Array.from({length:count[mode]},(_,j)=>id(n,mode,j)));
 const all=units.flatMap((_,i)=>keys(i+1)),validKeys=new Set(all);
 const db=()=>state.english||{},hist=k=>db().log?.[k]||[];
 function edit(){return state.english??={}}
 function validate(o,check,obj,date){
  if(o==null)return;
  check(obj(o)&&(!o.last||validKeys.has(o.last)||/^[1-6]-write-0$/.test(o.last)));
  check(o.speed==null||[.75,.9,1,1.1].includes(o.speed));
  validSheets(o.sheets,check,obj,date);
  check(o.log==null||obj(o.log));
  for(const [key,list] of Object.entries(o.log||{})){
   check(validKeys.has(key)&&Array.isArray(list));
   for(const a of list)check(obj(a)&&typeof a.ok==='boolean'&&typeof a.help==='boolean'&&typeof a.value==='string'&&a.value.length<240&&[0,1].includes(a.variant)&&date(a.date)&&Number.isSafeInteger(a.at)&&a.at>=0)
  }
  for(const [name,size] of [['writing',900],['drafts',220]]){
   check(o[name]==null||obj(o[name]));
   for(const [k,s] of Object.entries(o[name]||{}))check((name==='writing'?/^[1-6]$/.test(k):validKeys.has(k))&&typeof s==='string'&&s.length<=size)
  }
  check(o.help==null||obj(o.help));for(const [k,x] of Object.entries(o.help||{}))check(validKeys.has(k)&&x===true)
  check(o.pendingVariant==null||obj(o.pendingVariant));
  for(const [k,v] of Object.entries(o.pendingVariant||{}))check(validKeys.has(k)&&[0,1].includes(v));
  check(o.reviewRound==null||obj(o.reviewRound)&&validRound(o.reviewRound))
 }
 function clearPending(key){
  const data=db();
  for(const name of ['drafts','help','pendingVariant'])if(data[name])delete data[name][key]
 }
 // Preserve legacy drafts unless an already answered prompt has changed for a spaced review.
 function syncPending(q){
  const data=db(),k=q.key,v=data.pendingVariant?.[k];
  if(v===q.variant||v==null&&data.drafts?.[k]==null&&!data.help?.[k])return;
  const previous=summary(k);
  if(v!=null||previous.last?.variant!==q.variant&&previous.ready)clearPending(k);
  else (data.pendingVariant??={})[k]=q.variant
 }
 function samePrompt(q,notify=true){
  readOtherStudyTab();
  if(summary(q.key).variant===q.variant){syncPending(q);return true}
  if(notify){
   render();
   $('enError').textContent='已到复习时间，题目已更新。刚才的作答没有计分，请看新题再试。'
  }
  return false
 }
 function writeDraft(q,text){
  if(!samePrompt(q,false))return;
  const data=edit(),k=q.key;
  if(text){
   (data.drafts??={})[k]=text;
   (data.pendingVariant??={})[k]=q.variant
  }else if(data.drafts?.[k]!=null){
   delete data.drafts[k];
   if(!data.help?.[k]&&data.pendingVariant)delete data.pendingVariant[k]
  }else return;
  save()
 }
 function noteHelp(q){
  if(!samePrompt(q))return false;
  const data=edit();
  (data.help??={})[q.key]=true;
  (data.pendingVariant??={})[q.key]=q.variant;
  save();return true
 }
 const textOf=t=>t.replaceAll('/',' ');
 const clean=s=>s.normalize('NFKC').trim().replace(/[’‘]/g,"'").replace(/[.!?。！？]+$/,'').replace(/\s+/g,' ');
 const norm=s=>clean(s).toLowerCase();
 const initial=s=>s.slice(0,1).toUpperCase()+s.slice(1);
 // Keep punctuation on the sentence, not on the tile that happened to end the example.
 const chunks=q=>q.raw[0].split('/').map(t=>clean(t).replace(/^(My|Our|We|They|She|He|Does|Do|What|Where|Who|Why|How|When|Are|Is|There)\b/,w=>w.toLowerCase()));
 const ending=q=>q.answer.slice(-1);
 function arrange(q,steps){
  const bits=chunks(q);
  return steps.map((k,i)=>(i?bits[k]:initial(bits[k]))+(i===bits.length-1?ending(q):''))
 }
 function validOrder(q,v){
  const parts=chunks(q),last=parts.at(-1),head=parts.slice(0,-1);
  const ok=a=>norm(a.join(' '))===v.replace(/,/g,'');
  if(ok(parts))return true;
  if(/^(every day|after lunch|after school|after the game|before the game|now|in the garden|in the kitchen|on the plate|in the bowl)$/i.test(last)&&ok([last,...head]))return true;
  if(last==='every day'&&head.at(-1)==='at eight'){
   const start=head.slice(0,-1);
   return ok([...start,last,'at eight'])||ok(['at eight',last,...start])||ok([last,'at eight',...start])||ok(['at eight',...start,last])
  }
  return false
 }
 // American and British spellings follow the same rule in both a word and a phrase.
 const spelling=s=>norm(s).replace(/\bfavorite\b/g,'favourite');
 function caseHint(q,value){
  const text=clean(value);
  const weekday=q.answer.match(/\b(?:Friday|Saturday)\b/)?.[0];
  if(weekday&&!text.split(' ').some(t=>t===weekday))return '星期名称的首字母要大写，其余字母小写。';
  if(q.mode==='cloze'&&/^[A-Z]/.test(q.answer)&&!(/^[A-Z]/.test(text)))return '这个空在句首，第一个字母要大写。';
  return ''
 }
 const answerOK=(q,answer)=>{
  const v=norm(answer);if(!v)return false;
  if(q.mode==='order')return validOrder(q,v);
  return spelling(q.answer)===spelling(answer)&&!caseHint(q,answer)
 };
 function summary(key){
  const a=hist(key);let stage=0,due='',date='',variant=0;
  for(const r of a){
   date=r.date;
   if(!r.ok||r.help){stage=0;due=addDays(date,1)}
   else if(!due||date>=due){
    stage=Math.min(3,stage+1);
    due=stage===3?'':addDays(date,stage===1?2:7)
   }
   variant=r.variant;
  }
  const last=a.at(-1),wrong=!!last&&!last.ok,ready=!!due&&due<=day();
  // Clear an unanswered mistake on the original prompt before switching contexts.
  return {key,stage,due,date,last,wrong,ready,variant:ready&&!wrong?1-variant:variant,
   label:!last?'待练':wrong?'待订正':ready?'到期复习':stage===3?'隔周通过':stage===0?'待独立再做':stage===1?'独立答对':'隔日通过'}
 }
 const needs=(ids=all)=>ids.map(summary).filter(r=>r.wrong||r.ready).sort((a,b)=>Number(b.wrong)-Number(a.wrong)||a.due.localeCompare(b.due)||b.last.at-a.last.at);
 // A second context for each unit. The paper uses a complete passage and separate reading questions.
 const texts=[
  [
   ['Mia _ to school at seven. Her friends _ at the gate. When _ the music room open? At eight. They sing there until nine.',
    ['walks','walk','Mia 只有一人。描述习惯，walk 加 s。'],['wait','wait','friends 指多个人，动词用原形。'],['does','do','the music room 是单数。问开放时间用 does，open 保持原形。']],
   ['We _ at school at eight. Ben _ the door for us. What _ we do first? We sing a song.',
    ['arrive','arrive','主语是 We，一般现在时用原形。'],['opens','open','Ben 是一个人，open 后加 s。'],['do','do','主语是 we，提问用 do。']],
   ['Where do the friends wait?','At the gate.','In a car.','At home.','第 2 句的 at the gate 给出等候地点。'],
   ['What time does the music room open?','At eight.','At nine.','At seven.','短文先提问开放时间，再回答 At eight。']
  ],[
   ['It is noon. Tim _ making a card for his aunt. His cousins are _ a song. I _ helping them with the music.',
    ['is','be','Tim 是单数，正在做卡片用 is making。'],['singing','sing','are 后用 singing，表示正在唱歌。'],['am','be','I 与 am 搭配。']],
   ['Look! We _ having a picnic. My uncle is _ a kite. My cousins _ taking pictures.',
    ['are','be','We 搭配 are。'],['flying','fly','fly 直接加 ing，保留 y。'],['are','be','cousins 是复数。']],
   ['Who is the card for?','His aunt.','His uncle.','His teacher.','第 2 句 for 后面是收到卡片的人。'],
   ['What are the cousins doing?','Singing a song.','Buying a card.','Playing chess.','第 3 句 are singing 表明他们正在唱歌。']
  ],[
   ['Amy has two _ and some fruit for lunch. There _ some water in her bag. How _ bottles does she have? Just one.',
    ['sandwiches','sandwich','two 后用复数。sandwich 以 ch 结尾，加 es。'],['is','be','water 在这里不可数，搭配 is。'],['many','many 或 much','数的是 bottles，瓶子可以逐个数。']],
   ['I have three _ and some tea. There _ two cups on the desk. How _ tea do you want?',
    ['oranges','orange','three 后用复数 oranges。'],['are','be','two cups 作主语，用 are。'],['much','many 或 much','问茶的总量用 much。']],
   ['What does Amy have with her fruit?','Two sandwiches.','Three oranges.','Some cake.','第 1 句中 two sandwiches 和 some fruit 由 and 连接。'],
   ['How many bottles does she have?','One.','Two.','Three.','末句 Just one 表示只有一瓶。']
  ],[
   ['Our class plays tennis on Tuesdays. _ teaches us? Miss Li does. _ do we need? A racket and a tennis ball. My friend _ me a racket.',
    ['Who','问人','回答是 Miss Li，问人用 Who。'],['What','问物','回答是球拍和网球，问物用 What。'],['lends','lend','friend 是单数，lend 变为 lends。']],
   ['Leo likes football. _ likes football too? His sister. _ do they do on Fridays? They _ by the river.',
    ['Who','问人','His sister 是人，用 Who 提问。'],['What','问事情','问星期五做什么，使用 What。'],['run','run','They 指两个人，用动词原形。']],
   ['Who teaches the class?','Miss Li.','A friend.','A parent.','问句后的 Miss Li does 指李老师教大家。'],
   ['When does the class play tennis?','On Tuesdays.','On Fridays.','On Sundays.','第 1 句末尾说每周二打网球。']
  ],[
   ['A cat visits our house. _ does it sleep? Under a tree. _ does it come? At noon. _ does it come here? Because it likes the shade.',
    ['Where','问地点','Under a tree 指地点，用 Where。'],['When','问时间','At noon 指中午，用 When。'],['Why','问原因','Because 引出原因，用 Why 提问。']],
   ['Ben often visits the zoo. _ does he watch the fish? In the big hall. _ does he go? On Sundays. _ does he like the zoo? Because he loves animals.',
    ['Where','问地点','In the big hall 给出了地点。'],['When','问时间','On Sundays 表示时间。'],['Why','问原因','Because 后面说明了他喜欢动物园的原因，用 Why 提问。']],
   ['Where does the cat sleep?','Under a tree.','On a bed.','In a box.','第一个问句后的 Under a tree 说明地点。'],
   ['Why does the cat visit?','It likes the shade.','It is hungry.','It wants to play.','末句的 Because 后面说明了原因。']
  ],[
   ['We _ going to visit Hangzhou on Sunday. My uncle _ going to drive. I am going to _ a picture of the lake for my friend.',
    ['are','be','We 是复数主语，用 are。'],['is','be','My uncle 指一个人，用 is。'],['draw','draw','am going to 后接动词原形。']],
   ['I _ going to travel to Chengdu in May. My friends _ going to meet me. We are going to _ a park.',
    ['am','be','I 搭配 am。'],['are','be','friends 是复数，搭配 are。'],['visit','visit','are going to 后用动词原形。']],
   ['Who is going to drive?','The uncle.','The writer.','A friend.','第二句的主语 My uncle 是开车的人。'],
   ['What is the writer going to draw?','A lake.','A bridge.','A park.','末句中 a picture of the lake 说明画的内容。']
  ]
 ];
 function cloze(n,j,variant){
  const row=texts[n-1][variant],v=row[j+1];let next=-1;
  const prompt=row[0].replaceAll('_',()=>{
   next++;
   if(next===j)return '_';
   const previous=hist(id(n,'cloze',next)).at(-1);
   return previous?.ok&&previous.variant===variant?row[1+next][0]:'〔'+(next+1)+'〕'
  });
  const u=units[n-1];
  return {n,mode:'cloze',j,variant,key:id(n,'cloze',j),u,title:'短文第 '+(j+1)+' 空',word:v[1],answer:v[0],prompt,why:v[2],tip:u.clozeTips[j]}
 }
 function paperReading(n){
  return texts[n-1].slice(2).map(([prompt,answer,b,c,why],j)=>{
   const a=[answer,b,c],i=(n+j)%3;return {mode:'read',prompt,answer,why,opts:a.slice(i).concat(a.slice(0,i)),key:id(n,'paper',j)}
  })
 }
 // A whole word takes priority over a substring (ball is not basketball).
 // Some lemmas only occur in an inflected form, e.g. start → starts.
 function wordContext(u,word){
  const rows=u.text;
  return rows.find(([s])=>new RegExp('\\b'+word+'\\b','i').test(s))||rows.find(([s])=>new RegExp('\\b'+word,'i').test(s))
 }
 function detail(n,mode,j,variant=0){
  if(mode==='cloze')return cloze(n,j,variant);
  const u=units[n-1],key=id(n,mode,j),raw=mode==='phrase'||mode==='word'?u[mode+'s'][j]:mode==='read'?u.reading[2*j+variant]:u[mode][2*j+variant];
  const q={key,n,j,u,raw,mode,variant};
  if(mode==='read'||mode==='fill'){
   const [prompt,answer,b,c,why]=raw,opts=[answer,b,c],shift=(n+(mode==='read'?1:0)+j*2+variant)%3;
   const [title,tip]=mode==='read'?['阅读理解 '+(j+1),why.split('句')[0]+'句附近找一找。']:u.fillTips[j];
   return {...q,prompt,answer,why,opts:opts.slice(shift).concat(opts.slice(0,shift)),title,tip,sound:mode==='fill'?prompt.replace('_',answer):null}
  }
  if(mode==='order')return {...q,prompt:raw[1],answer:textOf(raw[0]),sound:textOf(raw[0]),why:raw[2],title:raw[1]};
  if(mode==='phrase'){
   const [answer,prompt,other]=raw,example=u.text[j][0],sentence=variant?other:example.replace(new RegExp(answer,'i'),'_');
   const exampleLine=variant?sentence.replace('_',answer):example;
   return {...q,prompt,answer,sentence,example:exampleLine,sound:answer,title:prompt,why:u.phraseNotes[j]}
  }
  const [answer,prompt]=raw,example=wordContext(u,answer)[0];
  return {...q,example,answer,prompt,sound:answer,title:prompt,why:answer==='favourite'?'本单元使用英式拼写 favourite，美式拼写 favorite 也接受。':answer==='Friday'?'星期名称的首字母要大写。':answer==='start'?'单词原形是 start。例句的主语是单数 lesson，所以动词用 starts。':'把这个词放回句子中，再读一次。'}
 }
 function forKey(key){
  const [n,mode,j]=key.split('-');return detail(+n,mode,+j,summary(key).variant)
 }
 const routeFor=key=>{const [n,mode,j]=key.split('-');return hash(n,mode,j)};
 const progress=n=>keys(n).filter(k=>hist(k).at(-1)?.ok).length;
 const completed=k=>!!hist(k).at(-1)?.ok;
 const retryRoute=k=>routeFor(k).replace(/(english\/\d+\/)/,'$1retry-');
 function resume(){
  const todo=needs(),r=db().reviewRound;
  if(validRound(r)){
   const k=r.items.slice(r.at).find(k=>todo.some(s=>s.key===k));
   if(k)return roundRoute(r.items,r.unit,r.filter,k)
  }
  if(todo.length)return retryRoute(todo[0].key);
  const last=db().last||'1-read-0';
  if(!completed(last)||db().drafts?.[last])return routeFor(last);
  const n=Number(last[0]),list=keys(n),next=list.indexOf(last)+1;
  const target=[...list.slice(next),...list.slice(0,next)].find(k=>!completed(k));
  return target?routeFor(target):hash(n,'write')
 }
 function entry(){
  const todo=needs().length,done=all.filter(completed).length;
  return go(resume(),ico('language')+(todo?'英语待复习 '+todo+' 项':done?'继续学英语':'英语学习'),'en-launch')
 }
 function family(){
  const due=needs(),started=all.filter(k=>hist(k).length),first=started.filter(k=>hist(k)[0].ok&&!hist(k)[0].help);
  const writing=units.map((u,j)=>[u,db().writing?.[j+1],j+1]).filter(r=>r[1]?.trim());
  const intro=started.length?'共练 '+started.length+' 项，首答独立答对 '+first.length+' 项，隔周独立通过 '+started.filter(k=>summary(k).stage===3).length+' 项。':'从课文主题出发，听懂一句话，再把里面的词和句型用到新场景。';
  return `<section class="en-family sheet"><div class="spread"><div><h2>六上英语</h2><p class="small">${intro}</p></div><div class="row">${sheetsLink(1)}${entry()}${go('english/1/review','复习记录 '+ico('next'),'flat')}</div></div>
   ${started.length?`<div class="en-stats">${Object.keys(count).map(mode=>{const rows=started.filter(k=>k.includes('-'+mode+'-')),own=rows.filter(k=>hist(k)[0].ok&&!hist(k)[0].help).length;return `<div><b>${names[mode]}</b><span>${rows.length?'首答独立 '+own+' / '+rows.length:'未开始'}</span></div>`}).join('')}</div>`:''}
    ${due.slice(0,3).map(s=>{const q=forKey(s.key);return `<a class="en-frow" href="#${retryRoute(s.key)}">Unit ${q.n} · ${names[q.mode]}　${esc(q.title)}<span>${s.label} ${ico('next')}</span></a>`}).join('')}
    ${familyMisses(started)}
    ${started.length?`<details><summary>家长核对首答（请在练习后查看）</summary>${started.map(k=>{
     const first=hist(k)[0],[n,mode,j]=k.split('-'),q=detail(+n,mode,+j,first.variant);
     return `<p>Unit ${n} · ${names[mode]} · ${esc(q.title)}　${md(first.date)} · ${first.ok?(first.help?'借助提示':'独立答对'):'答错'}　${en(first.value)}</p>`
    }).join('')}</details>`:''}
   ${writing.map(([u,t,n])=>`<details><summary>Unit ${n} · ${u.cn}　看孩子写的句子</summary><p lang="en">${esc(t)}</p>${go(hash(n,'write'),'回到表达练习','flat')}</details>`).join('')}</section>`
 }
 let sound=null,run=0,busy=null,logSpeed=1;
 function stopAudio(){
  run++;if(sound){sound.onended=sound.onerror=null;sound.pause();sound=null}
  if(busy){busy.classList.remove('speaking');busy.removeAttribute('aria-pressed');busy=null}
  const b=$('enPlaylist');if(b){b.innerHTML=ico('play')+'听全文';delete b.dataset.playing}
 }
 function speak(text,control,after=null){
  const url=source[text];if(!url)return;
  if(sound){sound.onended=null;sound.pause()}
  if(busy){busy.classList.remove('speaking');busy.removeAttribute('aria-pressed')}
  busy=control;const now=++run;
  if(control){control.classList.add('speaking');control.setAttribute('aria-pressed','true')}
  const s=sound=new Audio(url);s.playbackRate=logSpeed;
  const fail=()=>{if(run!==now)return;stopAudio();const error=$('enError');if(error)error.textContent='音频没有加载成功，请检查网络后重试。其他练习可以继续。'};
  if($('enError'))$('enError').textContent='';
  s.onended=()=>{if(run!==now)return;if(after)after();else stopAudio()};
  s.onerror=fail;s.play().catch(fail)
 }
 const button=(key,t,cls='',extra='')=>`<button type="button" data-en="${key}" class="${cls}" ${extra}>${t}</button>`;
 const speakBtn=(s,attr='')=>button('sound',ico('sound')+(attr?' '+attr:''),'en-hear',`data-en-text="${esc(s)}" aria-label="播放英语${attr||'示范'}"`);
 const flags=(n,k,j,cur)=>{
  const r=summary(id(n,k,j));return `<span class="en-dot ${r.wrong?'en-wrong':r.ready?'en-ready':r.last?'en-finished':''}" title="${r.label}">${r.wrong?'!':r.ready?ico('time'):r.last?ico('check'):j+1}</span>`
 };
 const chosen=(b)=>b?'aria-current="page"':'';
 function menu(n){
  return `<aside class="en-units"><div><h2>六上英语</h2><p>沪教版 · 五四学制</p></div>${units.map((u,j)=>{
     const k=j+1,done=progress(k);
    return `<a ${chosen(n===k)} href="#english/${k}/read-0"><span>${k}</span><div><b lang="en">${u.name}</b><small>${u.cn}　${done?'答对 '+done+'/'+total:'未完成'}</small></div></a>`
   }).join('')}<a class="en-guide-link" href="#english/${n}/guide">${ico('book')} 教材与学习方法</a></aside>`
 }
 function tabs(n,mode){
  return `<div class="en-tabs" aria-label="学习内容">${Object.entries(kinds).map(([m,title])=>{
    const to=m==='write'?hash(n,m):routeFor(keys(n).filter(t=>t.includes('-'+m+'-')).find(t=>!completed(t))||id(n,m,0));
    return `<a ${chosen(mode===m)} href="#${to}">${title}</a>`
  }).join('')}</div>`
 }
 const englishTrack='英语学习';
 const speed=()=>`<select id="enSpeed" aria-label="英语朗读速度">${[[.75,'慢速 0.75'],[.9,'稍慢 0.9'],[1,'正常语速'],[1.1,'稍快 1.1']].map(([v,t])=>`<option value="${v}" ${logSpeed===v?'selected':''}>${t}</option>`).join('')}</select>`;
 function reading(u){
  return `<div class="en-reading"><div class="en-topline"><h2 lang="en">${u.title}</h2><div class="en-actions">${button('play',ico('play')+'听全文','btn primary','id="enPlaylist"')}${button('translate','看译文','btn flat','aria-pressed="false"')}</div></div>
  <div class="en-lines">${u.text.map(([t,cn],j)=>{
   const phrase=u.phrases[j][0],pos=t.toLowerCase().indexOf(phrase.toLowerCase());
   return `<button type="button" data-en="line-${j}" aria-label="重听第 ${j+1} 句 · ${esc(t)}"><span class="en-read-icon">${ico('sound')}</span><span><span lang="en">${esc(t.slice(0,pos))}<mark>${esc(t.slice(pos,pos+phrase.length))}</mark>${esc(t.slice(pos+phrase.length))}</span><small hidden>${esc(cn)}</small></span></button>`
  }).join('')}</div><div class="en-reading-note">点句子跟读。标出的搭配可以在“词组填空”里练习。</div></div>`
 }
 function correction(q,attempt){
  const a=attempt.value,b=q.answer;
  if(q.mode==='word'||q.mode==='phrase'){
   const f=spelling(a),g=spelling(b);let j=0;while(j<Math.min(f.length,g.length)&&f[j]===g[j])j++;
   if(f===g)return caseHint(q,a)||'再对照一下本课的拼写。';
   if(j===g.length)return '前面都对了，看看末尾是不是多写了几个字母。';
   if(j===f.length)return '前面拼对了。还差 '+(g.length-j)+' 个字符，再听一遍末尾的发音。';
   if(f.replaceAll(' ','')===g.replaceAll(' ',''))return '字母都找对了。听一听，这里有几个单词？检查它们之间的空格。';
   return j?'前面拼对了。从第 '+(j+1)+' 个字符开始再检查。':'开头的字母不一样，再听一次第一个音。'
  }
  if(q.mode==='read')return q.raw[4].split('句')[0]+'句里有线索。先圈出问题里的疑问词，再回到文中找。';
  if(q.mode==='order')return q.why;
  if(q.mode==='cloze'&&norm(a)===norm(b)&&caseHint(q,a))return caseHint(q,a);
  return q.tip
 }
 function tileOrder(q){
  const items=chunks(q),offset=1+(q.n+q.j+q.variant)%(items.length-1);
  return items.map((t,i)=>[i,t]).slice(offset).reverse().concat(items.map((t,i)=>[i,t]).slice(0,offset))
 }
 const blank=s=>en(s).replace('_','<span class="en-blank" aria-label="空格"></span>');
 function practiceList(n,mode,j){
  const u=units[n-1],title={word:'听写清单',phrase:'本课搭配',fill:'换句练习',cloze:'短文填空进度',order:'句型清单'}[mode];
  const done=keys(n).filter(t=>t.includes('-'+mode+'-')&&completed(t)).length;
  return `<section class="en-tasklist"><div class="spread"><h2>${title}</h2><small>答对 ${done} / ${count[mode]}</small></div>
   ${Array.from({length:count[mode]},(_,index)=>{
    const q=forKey(id(n,mode,index)),r=summary(q.key);
    return `<a href="#${hash(n,mode,index)}" ${chosen(index===j)}>${flags(n,mode,index,j)}<span>${esc(q.title)}</span>${r.last?`<small>${r.label}</small>`:ico('next')}</a>`
   }).join('')}
   ${mode==='word'?'':`<div class="en-how"><b>先自己试一试</b><p>${{phrase:'先看空格前后的词。把搭配放进句子里，读一遍，意思通顺吗？',order:'先找出句子说的是谁、做了什么。排完再读一遍，注意问句和陈述句的区别。',fill:'先读完整句，看看哪些词能帮你做判断。选好后，把答案放回去再读一遍。',cloze:'方括号里的数字表示其他空，答对后会显示对应的词。先读完整段，再看上下文决定横线上填什么。'}[mode]}</p></div>`}
   </section>`
 }

 const ukIPA=[
 ['ˈlesən','stɑːt','ˈsaɪəns','ˈfeɪvərɪt','ˈsʌbdʒɪkt','ˈɪntrəstɪŋ','ˈlaɪbrəri','ˈstɔːri','bel','ˈhʌri'],
 ['ˈdɪnə','ˈiːvnɪŋ','ˈbɪzi','ˈkɪtʃɪn','ˈdɪʃɪz','ˈbrʌðə','ˈteɪbl','ˈsɪstə','ˈfæməli','ˈwɪndəʊ'],
 ['ˈbɜːθdeɪ','ˈbrekfəst','eɡz','bəʊl','raɪs','mɪlk','frɪdʒ','ˈæpl','pleɪt','smaɪl'],
 ['tiːm','ˈbɑːskɪtbɔːl','ˈpleɪɡraʊnd','ˈfraɪdeɪ','ɡeɪm','ˈrʌnɪŋ','pɑːs','bɔːl','ˈmɪnɪt','təˈɡeðə'],
 ['fɑːm','bʌs','ˈfɑːmə','dʌks','pɒnd','ˈɜːli','fiːd','ʃiːp','ˈkwaɪət','jɑːd'],
 ['ˈpeərənts','trɪp','ˈtrævl','treɪn','ˈvɪzɪt','ˈhɪstəri','mjuˈziːəm','ˈtɪkɪts','ˌɒnˈlaɪn','ˈfəʊtəʊz']
 ];
 function vocabCard(q){
  const {answer,n,j,mode,u}=q,word=mode==='word';
  const [sentence,cn]=word?wordContext(u,answer):u.text[j];
  const match=sentence.toLowerCase().indexOf(answer.toLowerCase());
  const line=esc(sentence.slice(0,match))+'<mark>'+esc(sentence.slice(match,match+answer.length))+'</mark>'+esc(sentence.slice(match+answer.length));
  return `<section class="en-flash"><div class="en-actions"><b lang="en">${esc(answer)}</b>${word?`<span class="en-ipa">/${ukIPA[n-1][j]}/</span>`:''}${speakBtn(answer,word?'听单词':'听搭配')}</div>
    <div class="en-example"><span lang="en">${line}</span> ${speakBtn(sentence,'听整句')}</div>
    <p>${esc(cn)}</p><small>先跟读，再合上卡片试一试。这次会记作辅助练习。</small>
    <div>${button('hidecard','合上，自己写 '+ico('arrow'),'btn primary')}</div></section>`
 }
 function sheetContext(q){
  const [code,date,idx]=location.hash.split('/').slice(3);
  if(!q||!decodeSheet(code)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^([0-9]|10|11)$/.test(idx))return null;
  const marks=db().sheets?.[code]?.grades?.[date];
  if(!marks||marks[+idx]==='o')return null;
  const questions=answerRows(code),n=Number(code[0]),here=questions[+idx];
  if(q.n!==n||q.mode!==here.mode||q.j!==here.j)return null;
  const back=sheetURL(code)+'/'+date;
  const next=questions.findIndex((it,k)=>k>+idx&&marks[k]!=='o'),item=questions[next];
  return {back,next:item?hash(n,item.mode,item.j)+'/'+code+'/'+date+'/'+next:back,
   action:item?'练第 '+(next+1)+' 题':'回到本卷',number:+idx+1}
 }
 function exercise(q,round=null,sheetTask=null){
  const {mode,n,j,u,key}=q,last=summary(key);
  let hint=!!db().help?.[key],steps=[],solved=null,finished=false,attempt=last.wrong&&!last.ready?last.last:null;
  const word=mode==='word',phrase=mode==='phrase',sentence=mode==='order',read=mode==='read';
  const opts=q.opts||[],wrap=$('enExercise');
  // Only restore feedback on the history entry where this exact attempt was completed.
  const previous=history.state?.enSolved;
  if(previous?.key===key&&last.last?.ok&&last.date===day()&&previous.at===last.last.at&&
     q.variant===last.last.variant&&!hint&&!db().drafts?.[key])solved=last.last;
  const rememberAnswer=row=>history.replaceState({...history.state,enSolved:row?{key,at:row.at}:null},'');
  const isOldClue=mode==='cloze'&&[3,4,5].includes(n)&&attempt?.variant===1&&attempt?.revision!==2;
  if(isOldClue)attempt=null;
  function answerFocus(){
   const el=wrap.querySelector('button[data-en=next],input[type=text],.en-bits button:not(:disabled),input[type=radio]:checked')||
    wrap.querySelector('input[type=radio],button[type=submit]:not(:disabled)');
   el?.focus({preventScroll:true})
  }
  function highlightSource(on){
   if(!read)return;
   const lines=q.why.split('句')[0].match(/\d+/g)||[];
   document.querySelectorAll('.en-lines button').forEach((el,i)=>el.classList.toggle('en-evidence',on&&lines.includes(String(i+1))))
  }
  function view(){
   const show=solved?.ok||finished,current=summary(key),input=esc(db().drafts?.[key]??'');
   highlightSource(hint||!!show);
   const peek=!show&&(word||phrase)?button('readcard','先认读','btn en-lookup'):'';
   const question=read?en(q.prompt):word?`<span>${q.prompt}</span>${speakBtn(q.sound,'听单词')}`:
    phrase?blank(q.sentence):sentence?esc(q.prompt):mode==='cloze'&&show?en(q.prompt).replace('_','<mark>'+esc(q.answer)+'</mark>'):blank(q.prompt);
   const help=mode==='cloze'?'只填横线处的第 '+(j+1)+' 空。提示词（'+q.word+'）':sentence?'点词块排成句子，首字母和句末标点会自动调整。':read?'从短文中找到依据。':word?'先听发音，再写出这个单词。':phrase?'用本课的搭配表示“'+q.prompt+'”。':'选词填空，再说说你的理由。';
   const optionText=opts.map((s,k)=>`<label class="${attempt&&attempt.value===s?'en-retry':''}"><input type="radio" name="v" value="${esc(s)}" required><i>${'ABC'[k]}</i>${en(s)}</label>`).join('');
   const notice=attempt?`<div class="en-feedback en-bad" role="status"><b>刚才写的是 ${en(attempt.value)}</b><p>${esc(correction(q,attempt))}</p></div>`:'';
   const before=`<div class="en-taskhead"><strong>${names[mode]}　${sheetTask?'纸卷第 '+sheetTask.number+' 题':round?round.place:(j+1)+' / '+count[mode]}</strong><small>${current.last?current.label:read?'先读后答':'自己试一试'}</small></div>
   <p class="en-instruct">${help} ${peek}</p><h2 class="en-problem">${question}</h2>`;
   const tiles=sentence?`<div id="enBuilt" aria-live="polite" class="en-built"></div><div class="en-bits">${tileOrder(q).map(([k,t])=>button('piece-'+k,en(t),'en-piece')).join('')}</div>`:'';
   const hintText=word||phrase?`<div class="en-hint">${en(q.answer.split(' ').map(x=>x[0]+'·'.repeat(x.length-1)).join('　'))}${phrase?speakBtn(q.answer,'听搭配'):''}</div>`:sentence?`<div class="en-hint">试着从 ${en(q.raw[0].split('/')[0])} 开始。</div>`:
    `<div class="en-hint">${esc(q.tip)}</div>`;
   const answer=`<form id="enTry" autocomplete="off">${opts.length?`<div class="en-choices">${optionText}</div>`:sentence?tiles:`<input lang="en" class="en-input" name="v" type="text" maxlength="90" required spellcheck="false" autocorrect="off" autocapitalize="off" aria-label="${word?'拼写单词':mode==='cloze'?'短文填空':'补全词组'}" placeholder="${word?'输入听到的单词':mode==='cloze'?'在这里填一个词':'填入完整词组'}" value="${attempt?'':input}">`}
   <div id="enHint" role="status">${hint&&(!attempt||word||phrase||sentence)?hintText:''}</div>${notice}
   <div class="en-foot"><button type="submit" class="btn primary">${attempt?'再核对一次':'核对答案'} ${ico('arrow')}</button>
    ${hint||attempt&&(mode==='fill'||mode==='cloze')?'':button('hint',ico('hint')+(read?'找线索':'提示'),'btn flat')}${attempt||hint?button('show','看解析','btn flat'):''}${sentence?button('clear','重排','btn flat'):''}</div></form>`;
   const alternate=sentence&&solved?.ok&&solved.value!==q.answer;
   const reason=word||phrase?q.example:null,miss=solved?.ok?latestMiss(key):null;
   const success=`<div class="en-feedback ${solved?.ok?'':'en-bad'}" role="status">
    <b>${!solved?.ok?'对照答案，再合上试一次':solved.help?'借助提示答对了，明天再独立试一次':!current.stage?'这次答对了，明天再独立试一次':current.stage===3?'隔周独立答对':'答对了'}</b>
    ${alternate?`<p>你的排法也正确　${en(solved.value)}</p><small>再听另一种排法</small>`:''}
    <div class="en-solution">${en(q.answer)}${q.sound?speakBtn(q.sound):''}</div>
    <p>${esc(q.why)}</p>${reason?`<p class="en-example">${en(reason)}${source[reason]?speakBtn(reason):''}</p>`:''}
    ${['fill','order','cloze'].includes(mode)?`<details class="en-reason"><summary>再想想怎样判断</summary><p>${esc(q.tip||q.u.why)}</p></details>`:''}
    ${solved?.ok&&current.due?`<small>下次复习　${md(current.due)}</small>`:''}</div>
    <div class="en-foot">${button('next',(!solved?.ok?'合上重做':sheetTask?sheetTask.action:round?round.action:j+1<count[mode]?'下一题':kinds[Object.keys(kinds)[Object.keys(kinds).indexOf(mode)+1]])+ico('arrow'),'btn primary')}${solved?.ok?button('again','再做一次','btn flat'):''}${miss?button('compare','对比错答','btn flat','aria-controls="enCompare" aria-expanded="false"'):''}</div>
    ${miss?`<div class="en-compare" id="enCompare" hidden>${miss.text}</div>`:''}`;
   wrap.classList.toggle('en-context',mode==='cloze');wrap.innerHTML=before+(show?success:answer);
   function rebuild(write=true){
    if(!sentence||show)return;
    const pool=chunks(q);
    $('enBuilt').innerHTML=arrange(q,steps).map((t,p)=>button('remove-'+p,en(t),'en-piece','aria-label="移除 '+esc(t)+'"')).join('')||'<small>先选第一个词块</small>';
    wrap.querySelectorAll('.en-bits button').forEach(b=>b.disabled=steps.includes(Number(b.dataset.en.split('-')[1])));
    wrap.querySelector('[type=submit]').disabled=steps.length!==pool.length;
    if(write)writeDraft(q,steps.join('-'))
   }
   function move(){
    if(!solved?.ok){finished=false;attempt=null;steps=[];writeDraft(q,'');view();answerFocus();return}
    if(sheetTask){location.hash=sheetTask.next;return}
    if(round){location.hash=round.next;return}
    if(j+1<count[mode])location.hash=hash(n,mode,j+1);
    else location.hash=hash(n,Object.keys(kinds)[Object.keys(kinds).indexOf(mode)+1])
   }
   const markHelp=()=>{if(!noteHelp(q))return false;hint=true;return true};
   wrap.onclick=e=>{
    const b=e.target.closest('[data-en]');if(!b)return;
    const [op,i]=b.dataset.en.split('-');
    if(op==='readcard'){
     stopAudio();if(!markHelp())return;wrap.innerHTML=before+vocabCard(q);wrap.querySelector('.en-lookup')?.remove();const b=wrap.querySelector('[data-en="sound"]');speak(q.answer,b);wrap.querySelector('[data-en=hidecard]')?.focus({preventScroll:true});return
    }
    if(op==='hidecard'){stopAudio();view();wrap.querySelector('input')?.focus();return}
    if(op==='piece'){steps.push(+i);rebuild();if(e.detail===0)answerFocus();return}
    if(op==='remove'){steps.splice(+i,1);rebuild();if(e.detail===0)answerFocus();return}
    if(op==='clear'){steps=[];rebuild();if(e.detail===0)answerFocus();return}
    if(op==='hint'){if(!markHelp())return;highlightSource(true);if(!read||!attempt)$('enHint').innerHTML=hintText;
     if(wrap.querySelector('[data-en=show]'))b.remove();else b.outerHTML=button('show','看解析','btn flat');
     answerFocus();return}
    if(op==='show'){if(!markHelp())return;finished=true;view();answerFocus();return}
    if(op==='next'){move();return}
    if(op==='compare'){
     const box=$('enCompare');box.hidden=!box.hidden;
     b.textContent=box.hidden?'对比错答':'收起错答';b.setAttribute('aria-expanded',String(!box.hidden));
     if(!box.hidden)box.scrollIntoView({block:'nearest'});return
    }
    if(op==='again'){rememberAnswer(null);solved=null;finished=false;attempt=null;steps=[];view();answerFocus()}
   };
   if(show)return;
   const form=$('enTry'),field=form.querySelector('input[type=text]');
   if(field&&db().drafts?.[key])field.value=db().drafts[key];
   if(field)field.oninput=()=>{field.setCustomValidity('');writeDraft(q,field.value)};
   if(sentence)rebuild(false);
   form.onsubmit=e=>{
    e.preventDefault();
    const value=sentence?arrange(q,steps).join(' '):String(new FormData(form).get('v')||'').trim();
    if(!value||/[<>]/.test(value)||/^(?:javascript|data|vbscript):/i.test(value)){
     if(field){field.setCustomValidity('请填写英文单词或词组。');field.reportValidity()}return
    }
    if(!samePrompt(q))return;
    const ok=answerOK(q,value);
    const help=hint||!!attempt||!!db().help?.[key]||(read&&!!document.querySelector('.en-lines small:not([hidden])'));
    const row={date:day(),at:Date.now(),value,variant:q.variant,ok,help,...(mode==='cloze'?{revision:2}:{})};
    const rows=edit().log??={};(rows[key]??=[]).push(row);
    clearPending(key);
    if(ok)advanceRound(key);
    if(ok){solved=row;rememberAnswer(row)}else attempt=row;
    save();steps=[];view();
    const box=$('enTasks');if(box)box.innerHTML=practiceList(n,mode,j);
    updateHeader(n);document.querySelector('.en-tabs').outerHTML=tabs(n,mode);
    answerFocus();
    wrap.querySelector('.en-foot')?.scrollIntoView({block:'nearest'})
   }
  }
  if(!solved&&sentence&&db().drafts?.[key])steps=[...new Set(db().drafts[key].split('-').map(Number))].filter(i=>Number.isInteger(i)&&i>=0&&i<q.raw[0].split('/').length);
  view()
 }
 function writing(n,u){
  return `<section class="en-writing"><h2>用自己的话说一说</h2><p>${esc(u.activity)}</p><textarea maxlength="900" id="enWrite" lang="en" placeholder="先说一遍，再写下两三句英文。" aria-label="我的英文表达">${esc(db().writing?.[n]||'')}</textarea><div class="spread"><span id="enSaved" class="small" role="status">随输入保存在本机</span>${go('english/'+n+'/review','看复习记录 '+ico('arrow'),'flat')}</div></section>
   <aside class="en-tasklist en-tell"><h2>和家长一起检查</h2><p>${esc(u.why)}</p><p>读给家长听。句首有没有大写？句末有没有标点？试着把句子里的一个信息换掉再说。</p>
   <details><summary>看一个例子</summary><p lang="en">${esc(u.model)}</p>${speakBtn(u.model,'听范例')}</details><small>这段表达由家长陪练，不计入自动判分。</small></aside>`
 }
 function updateHeader(n){
  const sel=document.querySelector('.en-units a[aria-current] small');if(sel){const done=progress(n);sel.textContent=units[n-1].cn+'　'+(done?'答对 '+done+'/'+total:'未完成')}
  if($('enReviewCount'))$('enReviewCount').textContent='复习记录'+(needs().length?' · '+needs().length:'')
 }
 const roundSize=5;
 const filterPattern=/^([0-6])-(any|read|word|phrase|fill|order|cloze)-(due|wrong|ready|done)-([0-9]{1,2})$/;
 function roundRoute(list,n,filter,here=list[0]){
  const code=list.map(k=>all.indexOf(k)).join('.');
  return retryRoute(here)+'/round/'+n+'/'+filter+'/'+code
 }
 function validRound(r){
  return !!r&&Number.isInteger(r.unit)&&r.unit>=1&&r.unit<=units.length&&
   typeof r.filter==='string'&&filterPattern.test(r.filter)&&Array.isArray(r.items)&&
   r.items.length>0&&r.items.length<=roundSize&&new Set(r.items).size===r.items.length&&
   r.items.every(k=>validKeys.has(k))&&Number.isInteger(r.at)&&r.at>=0&&r.at<r.items.length
 }
 function advanceRound(key){
  const r=db().reviewRound;
  if(!validRound(r)||r.items[r.at]!==key)return;
  const at=r.items.findIndex((k,i)=>i>r.at&&needs([k]).length);
  if(at<0)delete edit().reviewRound;
  else edit().reviewRound={...r,at}
 }
 function roundContext(q){
  const [flag,n,filter,items]=location.hash.split('/').slice(3);
  const todo=needs().map(s=>s.key);
  let list=[];
  if(flag==='round'&&/^[1-6]$/.test(n)&&filterPattern.test(filter)&&/^\d{1,3}(?:\.\d{1,3}){0,4}$/.test(items)){
   list=items.split('.').map(i=>all[+i]);
   if(!list.includes(q.key)||new Set(list).size!==list.length||!list.every(k=>validKeys.has(k)))list=[];
  }
  if(!list.length){
   const at=todo.indexOf(q.key);
   list=at<0?[q.key]:todo.slice(at,at+roundSize);
   history.replaceState(history.state,'','#'+roundRoute(list,q.n,'0-any-due-0'));
   return roundContext(q)
  }
  const at=list.indexOf(q.key),next=list.slice(at+1).find(k=>todo.includes(k)),back='english/'+n+'/review/'+filter;
  // Revisiting a solved result via Back must not replace the unfinished round.
  if(todo.includes(q.key))edit().reviewRound={unit:+n,filter,items:list,at};
  return {back,place:'本轮 '+(at+1)+' / '+list.length,next:next?roundRoute(list,n,filter,next):back,action:next?'下一项':'本轮完成，回记录'}
 }
 function latestMiss(key){
  const row=hist(key).findLast(r=>!r.ok);if(!row)return null;
  const [n,mode,j]=key.split('-'),q=detail(+n,mode,+j,row.variant);
  const changed=mode==='cloze'&&[3,4,5].includes(+n)&&row.variant===1&&row.revision!==2;
  const prompt=q.sentence||q.prompt;
  const text=`<small>${md(row.date)} · 最近一次错答</small>${changed?'':`<p>${en(prompt)}</p>`}
   <p>当时填了　${en(row.value)}</p>${changed?'<p>这道题已更新，保留当时的作答。</p>':`<p>参考答案　${en(q.answer)}</p>`}`;
  return {key,row,q,text}
 }
 function familyMisses(started){
  const misses=started.map(latestMiss).filter(Boolean).sort((a,b)=>b.row.at-a.row.at);
  if(!misses.length)return '';
  return `<details class="en-missed"><summary>对照最近的错答（${misses.length} 项）</summary>
   ${misses.map(({key,q,text})=>`<details><summary>Unit ${q.n} · ${names[q.mode]} · ${esc(q.title)}　${summary(key).label}</summary>${text}</details>`).join('')}</details>`
 }
 function records(n){
  const due=needs(),done=all.map(summary).filter(s=>s.last&&!s.ready&&!s.wrong).sort((a,b)=>(a.due||'z').localeCompare(b.due||'z'));
  const raw=location.hash.split('/')[3],fallback=!due.length&&done.length?'0-any-done-0':'0-any-due-0';
  const [,unit,kind,group,number]=filterPattern.exec(raw)||filterPattern.exec(fallback);
  const fits=s=>(unit==='0'||s.key[0]===unit)&&(kind==='any'||s.key.split('-')[1]===kind);
  const rows=due.filter(fits),past=done.filter(fits),groups={due:rows,wrong:rows.filter(s=>s.wrong),ready:rows.filter(s=>!s.wrong),done:past};
  const list=groups[group],pages=Math.ceil(list.length/roundSize),page=Math.max(0,Math.min(+number,pages-1)),offset=page*roundSize;
  const part=page=>[unit,kind,group,page].join('-'),route=page=>'english/'+n+'/review/'+part(page);
  const run=ix=>roundRoute(list.slice(ix,ix+roundSize).map(s=>s.key),n,part(page));
  const options=(a,v)=>a.map(([k,label])=>`<option value="${k}" ${v===k?'selected':''}>${label}</option>`).join('');
  const groupsText={due:'待复习',wrong:'待订正',ready:'到期复习',done:'已答对'};
  const row=(s,i)=>{
   const q=forKey(s.key),first=hist(s.key)[0],review=group!=='done',to=review?run(offset+i):routeFor(s.key);
   return `<div class="en-record"><span>Unit ${q.n} · ${names[q.mode]}</span><div><b>${esc(q.title)}</b><small>${md(first.date)} 首答　${first.ok?(first.help?'借助提示':'独立答对'):'答错'}　·　共 ${hist(s.key).length} 次</small></div><span>${s.label}${!review&&s.due?' · '+md(s.due):''}</span>${go(to,review?'从这里练':'再练','flat')}</div>`
  };
  const filters=`<div class="en-filters">
   <select id="enUnit" aria-label="筛选单元">${options([['0','全部单元'],...units.map((u,i)=>[String(i+1),'Unit '+(i+1)])],unit)}</select>
   <select id="enKind" aria-label="筛选题型">${options([['any','全部题型'],...Object.entries(names)],kind)}</select>
   <select id="enGroup" aria-label="筛选复习状态">${options(Object.entries(groupsText).map(([k,v])=>[k,v+' · '+groups[k].length]),group)}</select>
   ${group!=='done'&&list.length?go(run(offset),'开始这 '+Math.min(list.length-offset,roundSize)+' 项 '+ico('arrow'),'primary'):''}</div>`;
  const nav=pages>1?`<div class="en-paging">${page?go(route(page-1),'上一页','flat'):''}<span>第 ${page+1} / ${pages} 页</span>${page+1<pages?go(route(page+1),'下一页','flat'):''}</div>`:'';
  const empty=!due.length&&!done.length?'从听一个单词开始吧。':'这里没有符合条件的练习。';
  return `<section class="en-records"><div class="spread"><h2 tabindex="-1">英语复习记录</h2><div class="row">${sheetsLink(n)}${go(hash(n),'回到单元','flat')}</div></div>
   <div class="en-queue"><span>${due.length?'共 '+due.length+' 项待复习，其中 '+due.filter(s=>s.wrong).length+' 项待订正。每轮最多 5 项。':'今天没有待订正或到期的练习。'}</span>${nav}</div>
   ${filters}
   ${list.slice(offset,offset+roundSize).map(row).join('')||`<div class="en-empty">${empty}${unit!=='0'||kind!=='any'||group!=='due'?go('english/'+n+'/review','清除筛选','flat'):go(hash(n,'word'),'去听写单词 '+ico('next'),'flat')}</div>`}
   <details class="en-schedule"><summary>什么时候再练？</summary>做错的先订正，借助提示答对的隔天再做。独立答对后隔 2 天，再隔 7 天换题复习。一天多做几次也只前进一步。</details></section>`
 }
 function wireRecords(n){
  const root=app.querySelector('.en-records');if(!root)return;
  root.onchange=e=>{
   const name=e.target.id;
   if(!['enUnit','enKind','enGroup'].includes(name))return;
   const filter=[$('enUnit').value,$('enKind').value,$('enGroup').value,0].join('-');
   history.replaceState(null,'','#english/'+n+'/review/'+filter);
   root.outerHTML=records(n);wireRecords(n);$(name).focus({preventScroll:true})
  }
 }

 function guide(n){
  return `<section class="en-records"><div class="spread"><h2>从听懂一句话，到自己用出来</h2>${go(hash(n),'回到单元','flat')}</div>
  <p>对应沪教版五四学制六年级上册 6 个正式单元。先读课本 C 部分，再用本站原创短文和配套题练习。以下是精选词句，学校课本和教师要求仍是复习依据。</p>
  <div class="en-guide-table">${units.map((u,j)=>`<a href="#${hash(j+1)}"><b lang="en">Unit ${j+1}　${u.name}</b><span lang="en">${u.ref}</span><span>${u.rule}</span>${ico('next')}</a>`).join('')}</div>
  <h3>一次练 15 分钟</h3><p>先听 2 分钟，复述谁在哪里做了什么。用 5 分钟听写和补搭配，再用 5 分钟排句子、填空。最后 3 分钟，换一个人或时间，写两句自己的话。明天从复习记录开始。</p><h3>纸卷怎么用</h3><p>点击右上角「打印练习」，打印时会在本机保存卷号。在「复习记录」的「英语纸卷」中也可输入已有卷号，查看同卷答案、分题批改、练习同类题。纸笔与线上分别统计。</p>
  <div class="en-source">${[['教育部英语课程标准','https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582349487953.pdf'],['上海市秋季教学用书','https://edu.sh.gov.cn/xxgk2_zdgz_jcjy_04/20260810/339e915d906842caaf98736d562df96a.html'],['上外教材编写团队介绍','https://screle.shisu.edu.cn/ea/de/c16360a191198/page.htm'],['单元目录','https://www.jyeoo.com/resource/tb/3/101780']].map(([t,h])=>`<a href="${h}" target="_blank" rel="noopener noreferrer">${t} ${ico('next')}</a>`).join('')}</div></section>`
 }

 // A paper code records the exact printed word, phrase, ordering and grammar variants.
 // The reading passage is fixed per unit. Paper marks never count as online answers.
 const paperGroups=[['word',3],['phrase',2],['order',2],['fill',3]];
 function decodeSheet(code){
  if(typeof code!=='string'||!/^[1-6]-[0-9A-J]{10}$/.test(code))return null;
  let offset=2;
  const groups=[];
  for(const [mode,size] of paperGroups){
   const group=[],seen=new Set();
   for(let i=0;i<size;i++){
    const bit=parseInt(code[offset++],32),j=Math.floor(bit/2);
    if(j>=count[mode]||seen.has(j)||(mode==='phrase'&&!(bit%2)))return null;
    seen.add(j);group.push([mode,j,bit%2])
   }
   groups.push(group)
  }
  return groups
 }
 function validSheets(rows,check,obj,date){
  if(rows==null)return;
  check(obj(rows));
  for(const [code,row] of Object.entries(rows)){
   check(decodeSheet(code)&&obj(row)&&date(row.saved)&&obj(row.grades));
   for(const [when,marks] of Object.entries(row.grades))check(date(when)&&typeof marks==='string'&&/^[ohm]{12}$/.test(marks));
   const d=row.draft;
   if(d!=null)check(obj(d)&&date(d.date)&&typeof d.marks==='string'&&/^[ohm-]{12}$/.test(d.marks))
  }
 }
 const sheetURL=code=>'english/'+code[0]+'/sheet-'+code;
 function sheetsLink(n){
  const amount=Object.keys(db().sheets||{}).length;
  return go('english/'+n+'/sheets','英语纸卷'+(amount?' · '+amount:''),'flat')
 }
 function keepSheet(code){
  const rows=edit().sheets??={};
  if(!rows[code])rows[code]={saved:day(),grades:{}};
  return save()
 }
 function gradeTotals(marks){
  const num=k=>marks.split(k).length-1;
  return '独立对 '+num('o')+'　提示后对 '+num('h')+'　做错 '+num('m')+(num('-')?'　待批 '+num('-'):'')
 }
 function shelf(n){
  const sheets=Object.entries(db().sheets||{}).reverse().sort(([,a],[,b])=>b.saved.localeCompare(a.saved));
  return `<section class="en-records en-shelf"><div class="spread"><h2>六上英语纸卷</h2>${go('english/'+n+'/review','回到英语复习','flat')}</div>
  <p>打印时自动保存卷号。拿到孩子的卷子，按左上角卷号找回同一份题和解析。</p>
  <form id="enFindSheet"><label for="enPaperNo">卷号</label><input id="enPaperNo" required maxlength="16" autocomplete="off" placeholder="例如 1-4681302024"><button class="btn primary" type="submit">打开批改</button>${button('print','出 Unit '+n+' 练习卷','btn')}</form>
  <p id="enSheetError" role="status"></p>
  ${sheets.map(([code,row])=>{
   const dates=Object.keys(row.grades).sort(),recent=dates.at(-1);
   return `<div class="en-paper-list"><div><b>Unit ${code[0]} · ${units[code[0]-1].cn}</b><small>${code}</small></div><div>${row.draft?'批改已暂存':recent?gradeTotals(row.grades[recent]):'尚未批改'}<small>${recent?'最近作答 '+recent+'　共 '+dates.length+' 天':'保存于 '+row.saved}</small></div>
    ${button('reopen','试卷与答案','btn flat','data-code="'+code+'"')}${go(sheetURL(code),row.draft?'继续批改':recent?'查看与练习':'开始批改','btn')}</div>`
  }).join('')||'<div class="en-empty">还没有保存的卷子。可从上方出卷，也可输入已有卷号。</div>'}</section>`
 }
 function answerRows(code){
  const n=+code[0],reading=paperReading(n).map((q,j)=>({...q,j}));
  return [...reading,...decodeSheet(code).flat().map(([mode,j,v])=>detail(n,mode,j,v))]
 }
 function markSheet(code,selected){
  const n=+code[0],row=db().sheets?.[code]||{grades:{}},days=Object.keys(row.grades).sort().reverse();
  const date=selected||row.draft?.date||days[0]||day();
  let marks=row.draft?.date===date?row.draft.marks:row.grades[date]||'-'.repeat(12);
  const tasks=answerRows(code);
  const label=q=>q.mode==='read'?'阅读理解':names[q.mode];
  const current=row.grades[date];
  const pending=marks.includes('-');
  const done=current===marks&&!row.draft;
  return `<section class="en-records en-mark" data-sheet="${code}">
   <div class="spread"><h2>家长批改　${code}</h2><div class="row">${button('reopen','查看原卷和解析','btn flat','data-code="'+code+'"')}${sheetsLink(n)}</div></div>
   <div class="en-mtoolbar"><label>作答日期 <input type="date" id="enGradeDate" min="1000-01-01" max="${day()}" value="${date}"></label>
   <span>${gradeTotals(marks)}</span>${pending?button('rest','其余独立对','btn'):''}${done?button('changeGrade','修改这天','btn')+(date!==day()&&!row.grades[day()]?button('gradeToday','批改今天','btn primary'):''):button('commit',current?'更新本日批改':'保存批改','btn primary',pending?'disabled':'')}</div>
   <p class="en-note" role="status">${!localOK?'未写入本机，离开前请备份。':done?(/^o{12}$/.test(marks)?'12 题均独立答对。换一个时间或地点，再说一遍写下的句子。':'已保存。点击题号旁的「练同类题」继续巩固，线上成绩单独记录。'):row.draft?'已暂存。点保存后才计入本日记录。':'逐题标记，或先标做错和提示后对的题，再点「其余独立对」。'} 写作另请家长核对。</p>
   <div class="en-mgrid">${tasks.map((q,i)=>{
    const key=(q.opts?'ABC'[q.opts.indexOf(q.answer)]+'. ':'')+q.answer;
    return `<div class="en-mitem" role="group" aria-label="第 ${i+1} 题"><b>${i+1}</b><div><small>${label(q)}${done&&marks[i]!=='o'?`<span class="en-relearn"><a href="#${hash(n,q.mode,q.j)}/${code}/${date}/${i}" aria-label="第 ${i+1} 题，练同类题">练同类题 ›</a></span>`:''}</small>${en(key)}</div>
    <div>${[['o','独立对'],['h','提示'],['m','做错']].map(([v,t])=>button('score',t,'en-mkey',`data-mark="${v}" data-index="${i}" aria-label="第 ${i+1} 题${v==='h'?'提示后对':t}" aria-pressed="${marks[i]===v}" ${done?'disabled':''}`)).join('')}</div></div>`
   }).join('')}</div>
   ${row.draft?button('undoGrade','放弃暂存','btn flat'):''}
   ${days.length?`<details><summary>历次纸卷记录（${days.length}）</summary>${days.map(d=>`<p>${d}　${gradeTotals(row.grades[d])}</p>`).join('')}</details>`:''}
   </section>`
 }
 function sheetsAction(root,n){
  const form=$('enFindSheet');
  if(form)form.onsubmit=e=>{
   e.preventDefault();
   const code=$('enPaperNo').value.normalize('NFKC').toUpperCase().replace(/[−–—]/g,'-').replace(/\s/g,'').replace(/^([1-6])([0-9A-J]{10})$/,'$1-$2');
   if(!decodeSheet(code)){$('enSheetError').textContent='卷号无法识别。请核对横线前的单元号和后面的 10 位字符。';return}
   location.hash=sheetURL(code)
  };
  const panel=root.querySelector('.en-mark');
  if(!panel)return;
  const code=panel.dataset.sheet,dateField=$('enGradeDate'),when=dateField.value;
  function replace(date,focus){
   const y=window.scrollY;
   panel.outerHTML=markSheet(code,date);sheetsAction(root,n);
   (root.querySelector(focus)||root.querySelector('.en-mtoolbar button:not(:disabled)')||$('enGradeDate')).focus({preventScroll:true});window.scrollTo(0,y)
  }
  dateField.onchange=()=>{
   const d=dateField.value,stored=db().sheets?.[code];
   if(!d||d>day()||!dateField.validity.valid||day(new Date(d+'T12:00:00'))!==d){dateField.value=when;panel.querySelector('.en-note').textContent='请选择今天或更早的作答日期。';return}
   if(stored?.draft&&d!==when){
    if(stored.grades[when]||stored.grades[d]){dateField.value=when;panel.querySelector('.en-note').textContent='修改已有记录时不能转移到另一天。请先保存或放弃暂存。';return}
    stored.draft.date=d;save()
   }
   replace(d,'#enGradeDate')
  };
  panel.onclick=e=>{
   const b=e.target.closest('[data-en]'),op=b?.dataset.en;
   if(op==='gradeToday'){replace(day(),'#enGradeDate');return}
   if(!['score','rest','commit','undoGrade','changeGrade'].includes(op))return;
   const row=((edit().sheets??={})[code]??={saved:day(),grades:{}});
   let marks=row.draft?.marks||row.grades[when]||'-'.repeat(12);
   if(op==='changeGrade'){
    row.draft={date:when,marks}
   }else if(op==='undoGrade'){
    if(!confirm('放弃这次暂存的批改？此前保存的成绩会保留。'))return;
    delete row.draft
   }else if(op==='commit'){
    if(marks.includes('-'))return;
    row.grades[when]=marks;delete row.draft
   }else{
    if(op==='rest')marks=marks.replaceAll('-','o');
    else{
     const k=+b.dataset.index,t=b.dataset.mark;
     marks=marks.slice(0,k)+(marks[k]===t?'-':t)+marks.slice(k+1)
    }
    if(marks===row.grades[when])delete row.draft;
    else row.draft={date:when,marks}
   }
   save();replace(when,op==='score'?'[data-index="'+b.dataset.index+'"][data-mark="'+b.dataset.mark+'"]':'[data-en="commit"]:not(:disabled)')
  }
 }


 function printView(n,original=''){
  const u=units[n-1],dialog=document.createElement('dialog');dialog.className='en-print';dialog.setAttribute('aria-label','英语打印预览');
  const picker=(mode,len)=>keys(n).filter(k=>k.includes('-'+mode+'-')).sort((a,b)=>{
   const rank=k=>{const s=summary(k);return s.wrong?0:s.ready?1:!s.last?2:s.stage+3};
   return rank(a)-rank(b)
  }).slice(0,len).map(forKey);
  const parts=[['一、阅读下面的短文，选择正确答案。',paperReading(n)],['二、根据中文和首字母写出单词。',picker('word',3)],['三、用本单元的词组填空。',picker('phrase',2)],['四、连词成句，注意句首大写和标点。',picker('order',2)],['五、选择合适的词补全句子。',picker('fill',3)]];
  // Avoid handing out the spellings in the passage, other questions or the word tiles.
  const passage=texts[n-1][0][0].split('_').map((s,j)=>j?texts[n-1][0][j][0]+s:s).join('');
  const printedPrompts=()=>[u.name,passage,...parts.filter((p,i)=>i!==1).flatMap(p=>p[1].flatMap(q=>[q.prompt,q.sentence,q.mode==='order'?q.answer:'',...(q.opts||[])]))].filter(Boolean).join(' ').toLowerCase();
  parts[2][1]=picker('phrase',5).map(q=>detail(n,'phrase',q.j,1));
  const context=printedPrompts();
  parts[2][1]=parts[2][1].sort((a,b)=>Number(context.includes(a.answer.toLowerCase()))-Number(context.includes(b.answer.toLowerCase()))).slice(0,2);
  const used=printedPrompts();
  parts[1][1]=picker('word',10).sort((a,b)=>Number(used.includes(a.answer.toLowerCase()))-Number(used.includes(b.answer.toLowerCase()))).slice(0,3);
  if(original){
   const decoded=decodeSheet(original);
   if(!decoded||+original[0]!==n)return;
   decoded.forEach((list,k)=>parts[k+1][1]=list.map(([mode,j,v])=>detail(n,mode,j,v)))
  }
  const code=n+'-'+parts.flatMap((p,i)=>i?p[1].map(q=>(q.j*2+q.variant).toString(32)):[]).join('').toUpperCase();
  dialog.dataset.code=code;
  let answers=false;
  const html=()=>{
   let no=0;
   const form=parts.map(([label,items],p)=>`<section><h3>${label}</h3>
   ${p===0&&!answers?`<p lang="en" class="en-passage">${esc(passage)}</p>`:''}
   ${items.map(q=>{
    const options=q.opts?'　'+q.opts.map((v,i)=>'ABC'[i]+'. '+v).join('　  '):'';
    const stem=q.mode==='word'?q.prompt+'　'+q.answer[0]+'____________':q.mode==='phrase'?q.sentence.replace('_','________________')+'（'+q.prompt+'）':q.mode==='order'?tileOrder(q).map(x=>x[1]).join(' / ')+(ending(q)==='?'?'（问句）':'（陈述句）'):q.prompt.replace('_','________')+options;
    const key=(q.opts?'ABC'[q.opts.indexOf(q.answer)]+'. ':'')+q.answer;
    return `<p><b>${++no}. </b>${answers?`<strong>${esc(key)}</strong>　${esc(q.mode==='word'?q.prompt+' · '+q.example:q.mode==='phrase'?q.example:q.why)}`:esc(stem)+(q.mode==='order'?'<span class="en-rule"></span>':'')}</p>`
   }).join('')}</section>`).join('');
   return `<article class="en-a4"><div class="en-print-id">知新　·　六年级第一学期　英语　　Unit ${n} / ${u.cn}　卷号 ${code}　　　${answers?'家长用':'姓名 ______________　日期 ____________'}</div>
    <h2>${u.name}　${answers?'参考答案与讲解':'单元巩固练习'}</h2>${form}
    <section><h3>六、${n===4||n===5?'写两个问句，再口头回答。':'用自己的话写两句。'}</h3><p>${esc(u.activity)}</p>${answers?`<p>示例　${esc(u.model)}</p><p>连词成句和表达题允许其他合理写法。请核对句意、主谓搭配、大小写及标点。</p>`:'<span class="en-rule"></span><span class="en-rule"></span>'}</section></article>`
  };
  const draw=()=>{
   const saved=db().sheets?.[code]&&localOK;
   dialog.innerHTML=`<div class="en-printbar">${button('shelf','英语纸卷','btn flat')}${button('keep',saved?'已保存':'保存本卷','btn',saved?'disabled':'')}${button('grade','批改','btn')}${button('toggle',answers?'看学生卷':'看答案解析','btn')}${button('printNow',ico('print')+(answers?'打印答案':'打印学生卷'),'btn primary')}${button('close','关闭','btn flat')}</div>${html()}`
  };
  dialog.onclick=e=>{
   const k=e.target.closest('button')?.dataset.en;
   if(k==='toggle'){answers=!answers;draw();dialog.scrollTop=0}
   if(k==='keep'||k==='printNow'||k==='grade'){
    const ok=keepSheet(code);draw();
    if(!ok)dialog.querySelector('.en-printbar button:nth-child(2)').textContent='未保存';
    if(k==='printNow')window.print()
   }
   if(k==='shelf'||k==='grade'){
    const target=k==='shelf'?'english/'+n+'/sheets':sheetURL(code);
    dialog.close();if(location.hash==='#'+target)render();else location.hash=target
   }
   if(k==='close')dialog.close()
  };
  dialog.onclose=()=>{
   dialog.remove();
   if(location.hash.endsWith('/sheets')&&document.querySelector('#enFindSheet')&&db().sheets?.[code]&&!app.querySelector('[data-code="'+code+'"]'))render()
  };draw();document.body.append(dialog);dialog.showModal()
 }
 function page(f,part){
  if(!f){const path=resume();[,f,part]=path.split('/');history.replaceState(null,'','#'+path)}
  const n=Number(f)>=1&&Number(f)<=6&&Number.isInteger(+f)?+f:1,u=units[n-1];
  const value=part||'read-0',review=value.startsWith('retry-');
  const [requested,num]=value.replace(/^retry-/,'').split('-');
  const sheet=part?.startsWith('sheet-')?part.slice(6):'';
  const mode=sheet&&decodeSheet(sheet)&&+sheet[0]===n?'sheet':requested==='sheet'?'sheets':Object.hasOwn(kinds,requested)||['review','guide','sheets'].includes(requested)?requested:'read';
  const j=Number.isInteger(+num)&&+num>=0&&+num<count[mode]?+num:0;
  const read=mode==='read',scored=Object.hasOwn(count,mode),q=scored?forKey(id(n,mode,j)):null;
  const round=q&&review?roundContext(q):null,sheetTask=!round&&sheetContext(q),selectedDate=location.hash.split('/')[3];
  const backDate=mode==='sheet'&&/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)&&!db().sheets?.[sheet]?.draft&&db().sheets?.[sheet]?.grades?.[selectedDate]?selectedDate:'';
  logSpeed=db().speed||1;
  if(q)syncPending(q);
  if(scored||mode==='write'){edit().last=id(n,mode,j);save()}
  app.innerHTML=`<div class="en-page">${menu(n)}<div class="en-main">
  <div class="en-head"><div><h1 lang="en">Unit ${n}　${u.name}</h1><p>${u.cn}　·　配合课本 <span lang="en">${u.ref}</span>　·　${u.rule}</p></div>
  <div class="en-actions">${speed()}${sheetTask?go(sheetTask.back,'回到本卷','flat'):go(round?.back||'english/'+n+'/review',ico('time')+'<span id="enReviewCount">复习记录</span>','flat')}${button('print',ico('print')+'打印练习','btn')}</div></div>
  ${tabs(n,mode)}
  <p role="status" id="enError"></p>
  ${mode==='sheets'?shelf(n):mode==='sheet'?markSheet(sheet,backDate):mode==='review'?records(n):mode==='guide'?guide(n):
   `<div class="en-desk ${read?'en-read':''}">${mode==='write'?writing(n,u):`${read?reading(u):''}<section class="en-exercise" id="enExercise"></section>${read?'':'<aside id="enTasks">'+practiceList(n,mode,j)+'</aside>'}`}</div>`}
  <div class="en-tail"><span>原创配套练习　·　英文合成朗读</span>${go('log','学习档案','flat')}${go('report/english','家长报告','flat')}</div>
  </div></div>`;
  updateHeader(n);
  if(q)exercise(q,round,sheetTask);
  if(mode==='review')wireRecords(n);
  if($('enWrite'))$('enWrite').oninput=e=>{
   (edit().writing??={})[n]=e.target.value;
   $('enSaved').textContent=save()?'已保存到本机':'暂时无法保存，请复制文字后再离开。'
  };
  $('enSpeed').onchange=e=>{edit().speed=logSpeed=Number(e.target.value);if(sound)sound.playbackRate=logSpeed;save()};
  const root=app.querySelector('.en-page');sheetsAction(root,n);
  function sentence(i,chain){
   const btn=root.querySelector('[data-en="line-'+i+'"]');
   if(!btn){stopAudio();return}
    if(chain){$('enPlaylist').dataset.playing='true';$('enPlaylist').innerHTML=ico('pause')+'停止';btn.scrollIntoView({block:'nearest'})}
   speak(u.text[i][0],btn,chain?()=>sentence(i+1,true):null)
  }
  root.onclick=e=>{
   const b=e.target.closest('[data-en]');if(!b)return;
   const [op,i]=b.dataset.en.split('-');
   if(op==='sound'){if(b===busy){stopAudio();return}stopAudio();speak(b.dataset.enText,b)}
   else if(op==='line'){if(b===busy){stopAudio();return}stopAudio();sentence(+i,false)}
   else if(op==='play'){const playing=b.dataset.playing==='true';stopAudio();if(!playing)sentence(0,true)}
   else if(op==='translate'){
    const show=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(show));b.textContent=show?'收译文':'看译文';
    root.querySelectorAll('.en-lines small').forEach(k=>k.hidden=!show);
    if(show&&$('enTry'))noteHelp(q)
   }else if(op==='print'){stopAudio();printView(n)}
   else if(op==='reopen'){stopAudio();printView(+b.dataset.code[0],b.dataset.code)}
  }
 }
 window.addEventListener('beforeprint',()=>{
  const code=document.querySelector('.en-print[open]')?.dataset.code;
  if(code&&decodeSheet(code)&&!db().sheets?.[code])keepSheet(code)
 });
 window.addEventListener('pagehide',stopAudio);
 return {names,retryRoute,gradeTotals,page,stop:()=>{stopAudio();document.querySelector('dialog.en-print')?.close()},family,entry,validate,summary,needs,forKey,all,answerOK}
})();
