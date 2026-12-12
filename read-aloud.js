// The teacher reads the question, never its answer. Listening does not mark a hint as used.
// Each row has a versioned audio URL, duration in seconds and phrase start times.
const paperReader=(()=>{
 const clips={
  r1:["audio/reading/r1.mp3?v=1f6c52a8902",15.754,[0.0,3.325,5.04,8.96,12.89]],
  r2:["audio/reading/r2.mp3?v=308a5e6f95d",16.39,[0.0,2.91,4.64,6.995,8.36,10.975,11.575,13.6,14.935]],
  r3:["audio/reading/r3.mp3?v=e90269c949f",11.594,[0.0,4.13,6.17,7.63,8.735,9.59]],
  r4:["audio/reading/r4.mp3?v=947b1e805b7",18.794,[0.0,3.025,5.855,9.62,15.065]],
  r5:["audio/reading/r5.mp3?v=201993b593a",16.947,[0.0,1.86,3.82,6.38,9.225,12.075,14.77]],
  r6:["audio/reading/r6.mp3?v=adc6bf9ee71",26.767,[0.0,4.79,6.925,8.675,14.01,18.715,22.645]],
  r7:["audio/reading/r7.mp3?v=8337c121c5e",7.434,[0.0,1.27,5.445]],
  r8:["audio/reading/r8.mp3?v=0d826b0336a",9.274,[0.0,2.705,5.585]],
  r9:["audio/reading/r9.mp3?v=34486539448",6.794,[0.0,3.39]],
  r10:["audio/reading/r10.mp3?v=52898c9c249",5.673,[0.0,2.08,3.925]],
  r11:["audio/reading/r11.mp3?v=b0faebb814d",6.392,[0.0,3.155]],
  r12:["audio/reading/r12.mp3?v=9bf3da0f5a7",13.425,[0.0,3.58,7.125]],
  r13:["audio/reading/r13.mp3?v=7d30da770d6",10.154,[0.0,2.54,4.625,6.8]],
  r14:["audio/reading/r14.mp3?v=3b808e8758d",9.353,[0.0,4.335,6.465]],
  r15:["audio/reading/r15.mp3?v=0fc23954553",11.429,[0.0,3.26,6.765,7.495,8.61]],
  r16:["audio/reading/r16.mp3?v=766199b2a19",13.261,[0.0,1.79,4.915,9.07]],
  r17:["audio/reading/r17.mp3?v=8b84af44ccc",17.103,[0.0,3.215,6.58,11.9]],
  r18:["audio/reading/r18.mp3?v=c7d84c976f6",19.353,[0.0,4.46,7.345,9.085,14.775]],
  r19:["audio/reading/r19.mp3?v=c875a92fdb0",10.874,[0.0,2.375,5.645,7.73]],
  r20:["audio/reading/r20.mp3?v=4be32fe45b1",9.668,[0.0,2.365,4.18,7.515]],
  r21:["audio/reading/r21.mp3?v=7fbf912a643",20.148,[0.0,6.795,10.335,13.23,15.39]],
  r22:["audio/reading/r22.mp3?v=0a58e3e9e77",12.074,[0.0,3.66,7.18,10.0]],
  r23:["audio/reading/r23.mp3?v=1119100c3da",20.314,[0.0,2.025,5.975,7.92,11.75,14.23,17.385,18.695]],
  r24:["audio/reading/r24.mp3?v=bd9113575ab",14.385,[0.0,1.755,9.425]],
  r25:["audio/reading/r25.mp3?v=2a89149aad6",16.794,[0.0,4.385,7.89,9.765,12.525,15.03]],
  r25a:["audio/reading/r25a.mp3?v=7022dd5e9ce",2.874,[0.0]],
  r25b:["audio/reading/r25b.mp3?v=6fb0b6df565",8.222,[0.0]],
  r25c:["audio/reading/r25c.mp3?v=739f79292e0",15.735,[0.0]],
  r26:["audio/reading/r26.mp3?v=c69d3216d45",9.83,[0.0,1.705,3.615,5.845,8.48]],
  r26a:["audio/reading/r26a.mp3?v=b629ad07a3c",8.786,[0.0]],
  r26b:["audio/reading/r26b.mp3?v=101054beedb",5.104,[0.0]],
  r26c:["audio/reading/r26c.mp3?v=984c506a0f6",4.634,[0.0]],
  r26d:["audio/reading/r26d.mp3?v=f95aadd9998",5.985,[0.0]],
  r27:["audio/reading/r27.mp3?v=8fbd06bc979",16.946,[0.0,1.765,7.565,12.52]],
  r27a:["audio/reading/r27a.mp3?v=8e461fd0b97",6.314,[0.0]],
  r27b:["audio/reading/r27b.mp3?v=5ea38e8d665",4.792,[0.0]]
 };
 let active=null;
 function bar(i){
  const label='听读第 '+i+' 题';
  return `<div id="rdBar" role="group" aria-label="听老师读题">
    <span class="rd-tip">点原题可回听</span>
    <button type="button" class="rd-toggle" aria-label="${label}" title="${label}，播放时可点原题中的一句回听">${ico('sound')}<span>听读题</span></button>
    <button type="button" class="rd-again" aria-label="再听这一句" title="再听这一句" hidden>${ico('refresh')}</button>
    <span class="rd-notice" role="status"></span>
   </div>`
 }
 function stopReading(){
  active?.close();active=null
 }
 function start(){
  const box=$('rdBar'),root=$('dcWorkspace'),id=pageNo;
  if(!box||!root||!clips['r'+id])return;
  const main=box.querySelector('.rd-toggle'),again=box.querySelector('.rd-again');
  const keys=['r'+id];
  // The longer problems have a shared stem, followed by the selected question.
  if(id>=25){
   const key='r'+id+String.fromCharCode(97+subPart);
   if(clips[key])keys.push(key)
  }
  const parts=keys.map(k=>clips[k]);
  const total=parts.reduce((sum,v)=>sum+v[1],0);
  let audio=null,index=-1,current=-1,on=false,frame=0,ticket=0,closed=false;
  const lit=new Map();
  for(const el of root.querySelectorAll('[data-rd]')){
   const key=+el.dataset.rd;
   if(!lit.has(key))lit.set(key,[]);
   lit.get(key).push(el);
  }
  function light(n){
   if(current===n)return;
   for(const el of lit.get(current)||[])el.classList.remove('rd-lit');
   current=n;
   for(const el of lit.get(n)||[])el.classList.add('rd-lit');
  }
  const live=()=>!closed&&box.isConnected;
  function controls(mode){
   const text={on:'暂停',wait:'继续',end:'再听',fail:'重试'}[mode];
   const title={on:'暂停读题',wait:'继续读题',end:'重听第 '+id+' 题',fail:'重新加载读题语音'}[mode];
   main.innerHTML=ico(mode==='on'?'pause':mode==='wait'?'play':'sound')+'<span>'+text+'</span>';
   main.title=title;main.setAttribute('aria-label',title);
   const show=mode==='on'||mode==='wait';
   again.hidden=!show;
   box.classList.toggle('rd-running',show);
   root.classList.toggle('rd-follow',show);
   box.querySelector('.rd-notice').textContent=mode==='fail'?'声音加载失败，请点重试。':'';
  }
  function paint(){
   if(!live()||!audio)return;
   const t=audio.currentTime,at=parts[index][2];
   const j=Math.max(0,at.findLastIndex(time=>time<=t+.006));
   light(index?parts[0][2].length+j:j);
   main.style.setProperty('--rd-pos',Math.min(100,100*(t+(index?parts[0][1]:0))/total)+'%')
  }
  function tick(){
   if(!live()||!on)return;
   paint();frame=requestAnimationFrame(tick)
  }
  function pause(){
   if(!on)return;
   on=false;ticket++;cancelAnimationFrame(frame);audio?.pause();controls('wait')
  }
  function release(){
   const a=audio;audio=null;
   if(!a)return;
   a.onended=a.onerror=a.onloadedmetadata=a.onseeked=null;
   a.pause();a.removeAttribute('src');a.load()
  }
  function close(mode='end'){
   if(closed)return;
   closed=true;ticket++;on=false;cancelAnimationFrame(frame);
   light(-1);release();controls(mode);
   if(active?.close===close)active=null;
  }
  function play(k=0,j=0,resume=false){
   if(!live())return;
   // Pause the explanation in place, including a basic lesson that has no audio.
   bcSession?.pause();if(playing||preAudio)stop(false);
   const request=++ticket;
   if(k!==index){
    release();index=k;
    const a=audio=new Audio(parts[k][0]);
    a.onerror=()=>{if(live()&&audio===a)close('fail')};
    a.onended=()=>{
     if(!live()||audio!==a)return;
     if(index+1<parts.length)play(index+1);
     else close()
    };
    a.onseeked=paint
   }
   const a=audio;
   if(!resume){
    const t=parts[k][2][j]||0;
    a.onloadedmetadata=null;
    if(a.readyState>=1)a.currentTime=t;
    else if(t)a.onloadedmetadata=()=>{if(live()&&a===audio)a.currentTime=t}
   }
   a.playbackRate=deskSpeed;on=true;controls('on');cancelAnimationFrame(frame);tick();
   a.play().catch(()=>{if(live()&&ticket===request)close('fail')})
  }
  function seek(n){
   const offset=parts[0][2].length;
   if(n>=0&&lit.has(n))n<offset?play(0,n):play(1,n-offset)
  }
  active={close,pause,seek,rate:()=>{if(audio)audio.playbackRate=deskSpeed},
   toggle:()=>on?pause():play(index,0,true),repeat:()=>seek(current)};
  play()
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('#rdBar .rd-toggle')){if(active)active.toggle();else start();return}
  if(e.target.closest('#rdBar .rd-again')){active?.repeat();return}
  const phrase=e.target.closest('#dcWorkspace.rd-follow [data-rd]');
  if(phrase&&!window.getSelection()?.toString())active?.seek(+phrase.dataset.rd)
 });
 window.addEventListener('pagehide',stopReading);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)active?.pause()});
 return {bar,close:stopReading,pause:()=>active?.pause(),rate:()=>active?.rate()}
})();
