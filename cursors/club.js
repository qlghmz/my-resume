const $=s=>document.querySelector(s), params=new URLSearchParams(location.search);
let zh=(params.get('lang')||navigator.language).startsWith('zh');
const tr=(en,cn)=>zh?cn:en;
document.documentElement.lang=zh?'zh-CN':'en';
if(zh)document.querySelectorAll('[data-zh]').forEach(e=>e.textContent=e.dataset.zh);
$('#lang').onclick=()=>{params.set('lang',zh?'en':'zh');location.search=params.toString()};
$('#guide').onclick=()=>{stop();$('#help').showModal()};
const paths={copy:'M9 8h10v13H9zM15 5V3H4v13h2',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',play:'M6 4l13 8-13 8z',pause:'M8 5v14m8-14v14',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="'+paths[k]+'"/></svg>';
let timer;
function note(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2800)}
const names=['Normal','Help','Working','Busy','Precision','Text','Handwriting','Unavailable','Vertical','Horizontal','Diagonal ↘','Diagonal ↗','Move','Alternate','Link','Person','Location'];
const cn='常规 帮助 后台运行 忙碌 精确选择 文本 手写 不可用 垂直 水平 斜向↘ 斜向↗ 移动 候选 链接 人员 位置'.split(' ');
const ptr=document.createElement('canvas');ptr.width=ptr.height=128;ptr.className='pointer';document.body.append(ptr);
let active=null;
function stop(){if(active)active.reset();active=null;document.body.classList.remove('testing')}
function point(e){if(!active)return;const [x,y]=active.hot();ptr.style.left=e.clientX-x*56/128+'px';ptr.style.top=e.clientY-y*56/128+'px'}
document.addEventListener('pointermove',point);
document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
window.addEventListener('blur',stop);
document.documentElement.addEventListener('mouseleave',stop);
Object.entries(packs).forEach(([name,pack],idx)=>{
 const id=idx?'P001':'A001',title=tr(name,idx?'普拉娜':'阿罗娜'),card=document.createElement('article');
 const copy=tr('Copy link for desktop','复制链接到电脑打开'),trial=tr('Try cursor','试用指针');
 card.id=id;
 card.innerHTML=`<div class="stage"><span class="code">${id}</span><i class="star">✦</i><i class="star">✦</i><i class="star">✦</i>
 <canvas width="320" height="320" role="img" aria-label="${name}"></canvas>
 <button class="copy" title="${copy}" aria-label="${copy}">${icon('copy')}</button>
 <div class="controls"><button class="prev" aria-label="${tr('Previous','上一个')}">${icon('prev')}</button>
 <select aria-label="${title} · ${tr('Action','动作')}">${names.map((v,i)=>'<option value="'+i+'">'+String(i+1).padStart(2,'0')+' · '+(zh?cn[i]:v)+'</option>').join('')}</select>
 <button class="next" aria-label="${tr('Next','下一个')}">${icon('next')}</button><button class="play"></button></div></div>
 <div class="content"><div class="row"><h2>${title}</h2><div class="actions"><button class="try">${trial}</button><button class="share">${tr('Copy link','复制链接')}</button></div></div>
 <div class="downloads">${Object.entries(pack.files).map(([os,f])=>`<a href="${name}/${name}-${os}-EN.zip" download data-analytics="cursor_download" data-analytics-target="${name}-${os}">${icon('download')}${os==='Mac'?'macOS':os} <small>${f.size} MiB</small></a>`).join('')}</div>
 <details><summary>${tr('ZIP contents & SHA-256','压缩包内容和 SHA-256 校验值')}</summary>${Object.entries(pack.files).map(([os,f])=>'<p>'+os+' · '+(os==='Mac'?'.cape':'.ani + .cur')+' + README.txt</p><code>'+f.sha256+'</code>').join('')}</details></div>`;
 $('#cards').append(card);
 const el=s=>card.querySelector(s),canvas=el('canvas'),select=el('select'),keys=Object.keys(pack.states),play=el('.play');
 const share=async()=>{const url=new URL('./',location.href);url.hash=id;
 try{await navigator.clipboard.writeText(url.href);note(tr('Link copied. Open it on your computer.','链接已复制，可在电脑浏览器打开。'))}catch{prompt(copy,url.href)}};
 el('.copy').onclick=el('.share').onclick=share;
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,frame=0,img,state,task,run=0;
 function draw(){canvas.getContext('2d').clearRect(0,0,320,320);canvas.getContext('2d').drawImage(img,frame%4*320,Math.floor(frame/4)*320,320,320,0,0,320,320);if(active===trialObj){const c=ptr.getContext('2d');c.clearRect(0,0,128,128);c.drawImage(canvas,0,0,128,128)}}
 function tick(){clearTimeout(task);draw();if(!paused)task=setTimeout(()=>{frame=(frame+1)%16;tick()},state.rate[frame]*1000/60)}
 function load(){const n=++run,key=keys[+select.value],pic=new Image();
 pic.onload=()=>{if(n!==run)return;state=pack.states[key];img=pic;frame=0;tick()};
 pic.onerror=()=>{if(n===run)note(tr('Preview unavailable. Try again.','预览加载失败，请重试。'))};
 pic.src=name+'/'+key+'.webp'}
 function syncPlay(){play.innerHTML=icon(paused?'play':'pause');play.setAttribute('aria-label',paused?tr('Play','播放'):tr('Pause','暂停'))}
 play.onclick=()=>{paused=!paused;syncPlay();if(img)tick()};
 select.onchange=load;
 for(const [k,dir] of [['prev',-1],['next',1]])el('.'+k).onclick=()=>{select.selectedIndex=(select.selectedIndex+dir+keys.length)%keys.length;load()};
 const trialObj={hot:()=>state.hot,reset:()=>el('.try').textContent=trial};
 el('.try').onclick=e=>{const same=active===trialObj;stop();if(same||!img)return;active=trialObj;draw();point(e);document.body.classList.add('testing');el('.try').textContent=tr('Exit · Esc','退出 · Esc');note(tr('Move your mouse. Press Esc to exit.','移动鼠标试用，按 Esc 退出。'))};
 syncPlay();load()
});
function jump(){if(/^#(A001|P001)$/i.test(location.hash))document.getElementById(location.hash.slice(1).toUpperCase()).scrollIntoView({block:'center'})}
window.addEventListener('hashchange',jump);jump();
document.querySelectorAll('.social a').forEach(a=>{a.dataset.analytics='cursor_follow_click';a.dataset.analyticsTarget=a.hostname});
