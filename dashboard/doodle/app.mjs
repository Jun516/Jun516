import { readSnapshot, calendarWindow } from './calendar.mjs';
let stats = null;
const images={cat:'./assets/cat.png',stickers:'./assets/projects.png',deer:'./assets/deer-flow.svg',qwen:'./assets/qwen-code.svg',sandbox:'./assets/opensandbox.svg'};
const icons={
 github:'<path fill="currentColor" stroke="none" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.18-3.25.71-3.94-1.38-3.94-1.38-.54-1.35-1.31-1.71-1.31-1.71-1.07-.72.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.05 1.79 2.76 1.27 3.43.97.11-.76.41-1.27.75-1.56-2.6-.3-5.33-1.3-5.33-5.78 0-1.28.46-2.32 1.2-3.14-.12-.3-.52-1.49.12-3.1 0 0 .98-.32 3.22 1.2a11.1 11.1 0 0 1 5.85 0c2.23-1.52 3.21-1.2 3.21-1.2.65 1.61.24 2.8.12 3.1.75.82 1.2 1.86 1.2 3.14 0 4.5-2.74 5.48-5.34 5.77.42.36.79 1.07.79 2.16l-.02 3.21c0 .31.21.68.81.56A11.7 11.7 0 0 0 12 .6Z"/>',
 scope:'<g transform="rotate(-22 12 8)"><rect x="9" y="5" width="12" height="6" rx="1.1"/><path d="M21 4v8M9 6H4v4h5m-5-2H1"/></g><path d="m12 11-5 10m5-10 5 10m-5-10v9"/>',
 book:'<path d="M12 6a11 11 0 0 0-10-1v14a11 11 0 0 1 10 1 11 11 0 0 1 10-1V5a11 11 0 0 0-10 1Zm0 0v14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
 globe:'<circle cx="12" cy="12" r="9.7"/><ellipse cx="12" cy="12" rx="4.1" ry="9.7"/><path d="M2.5 12h19"/>',
 sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6 20 4"/>',
 moon:'<path d="M21 14a9 9 0 0 1-11-11A9 9 0 1 0 21 14Z"/>',
 star:'<path d="M9.5 3.5C10.5 10.5 11.5 11.5 18 12.5 11.5 13.5 10.5 14.5 9.5 21.5 8.5 14.5 7.5 13.5 1 12.5 7.5 11.5 8.5 10.5 9.5 3.5Z" fill="currentColor" stroke="none"/><path d="M18 1v7M14.5 4.5h7M19.5 16v5M17 18.5h5"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="3.3"/>',
 play:'<path d="m6 4 13 8-13 8z" fill="currentColor"/>',
 merge:'<path d="M6 8v8m0-8a9 9 0 0 0 9 6h1"/><circle cx="6" cy="5" r="3"/><circle cx="6" cy="19" r="3"/><circle cx="19" cy="14" r="3"/>',
 pr:'<circle cx="6" cy="5" r="2.65"/><circle cx="6" cy="19" r="2.65"/><circle cx="18" cy="19" r="2.65"/><path d="M6 8v8m12 0V8a3 3 0 0 0-3-3h-3m2-2-2 2 2 2"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3.5h1m3 0h1"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 lab:'<path d="m8 8-5 4 5 4m8-8 5 4-5 4m-3-12-2 16"/>',
 game:'<path d="M8 6c-4 0-5 4-6 11-.3 3 2.5 4 4.4 1.5L9 16h6l2.6 2.5C19.5 21 22.3 20 22 17c-1-7-2-11-6-11Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2.8-2h.1"/>',
 bag:'<rect x="2.5" y="6.5" width="19" height="14" rx="2.5"/><path d="M8 6V4c0-1 1-1 2-1h4c1 0 2 0 2 1v2M3 12c6 2 12 2 18 0m-9 1v2"/>',
 view:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M5 6.5h.05M8 6.5h.05"/>',
 python:'<path fill="#61adf3" stroke="none" d="M11.8 1C7.6 1 6 2 6 4.5v2h6v1H4.9C2 7.5 1 9.1 1 12c0 3.6 1.3 5.1 3.6 5.1H6v-2.3c0-2.5 1.6-3.6 4-3.6h4.3c2.4 0 3.6-1.2 3.6-3.3V4.5C17.9 2 16.5 1 11.8 1Z"/><circle cx="9" cy="4" r="1" fill="#16233a" stroke="none"/><g transform="rotate(180 12 12)"><path fill="#ffda5f" stroke="none" d="M11.8 1C7.6 1 6 2 6 4.5v2h6v1H4.9C2 7.5 1 9.1 1 12c0 3.6 1.3 5.1 3.6 5.1H6v-2.3c0-2.5 1.6-3.6 4-3.6h4.3c2.4 0 3.6-1.2 3.6-3.3V4.5C17.9 2 16.5 1 11.8 1Z"/><circle cx="9" cy="4" r="1" fill="#16233a" stroke="none"/></g>',
 ts:'<rect fill="#3178c6" stroke="none" x="1" y="1" width="22" height="22" rx="3"/><path stroke="#fff" d="M5 10h7m-3.5 0v10m11-9c-1.8-2.3-5.6-1-5.2 1.5.2 2 5.7 1.6 5.4 5-.3 2.6-4.2 3.2-6 1.2"/>',
 rust:'<circle cx="12" cy="12" r="9.2" stroke-width="2.5"/><circle cx="12" cy="12" r="10.5" stroke-width="2.5" stroke-dasharray=".5 3.6"/><path d="M8 16h3m-1.6 0V8H8m2 0h3.8a2.2 2.2 0 0 1 0 4.4H10m2 0c4 0 2 3.6 5 3.6" stroke-width="2.1"/>'
};

const $=s=>document.querySelector(s);
const i=(key,cls='')=>`<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${icons[key]}</svg>`;
const github='https://github.com/Jun516';
const board='../';
const listUrl='https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3AJun516';
const link=(url,content,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${content}</a>`;
const cases=[
 {name:'DeerFlow',key:'deer',repo:'bytedance/deer-flow',no:7782,language:'Python',color:'#5199e7',
 brief:['新会话按需启动沙箱，简单问候无需等待容器就绪。','Defer sandbox startup so a simple greeting doesn’t have to wait for a container.'],
 title:['为什么只说一句「你好」，Agent 就要启动沙箱？','Why did saying “hello” start a sandbox?'],
 issue:['开启授权后，新会话会在模型回复前准备技能白名单。这一步提前获取了 AIO 沙箱，即使已经开启延迟初始化，简单的问候也要等待容器。','With authorization enabled, preparing a thread’s skill allowlist acquired an AIO sandbox before the model could respond, even with lazy initialization enabled.'],
 fix:['把准备权限和获取沙箱分开。新会话仍然先确定可用技能，等第一次调用依赖沙箱的工具时再获取 AIO 沙箱。已有沙箱绑定的会话沿用原来的恢复流程。','I separated permission setup from sandbox acquisition. Fresh sessions still prepare their authorized skills up front, then acquire AIO on the first sandbox-backed tool call. Sessions with existing bindings keep their original restore behavior.'],
 check:['回归测试覆盖同步和异步会话，并检查首次调用工具时的授权流程。','Regression tests cover synchronous and asynchronous runs, including authorization on the first tool call.']},
 {name:'Qwen Code',key:'qwen',repo:'QwenLM/qwen-code',no:15181,language:'TypeScript',color:'#4997d6',
 brief:['修正批处理预检中的输出上限，让检查结果与实际请求一致。','Make batch checks report the same output limit as the actual request.'],
 title:['同一份配置，为什么预检和试运行给出不同的输出上限？','Why did a batch check disagree with a dry run?'],
 issue:['配置 max_completion_tokens 或 max_new_tokens 后，试运行能正确读出上限，批处理预检却仍显示使用模型提供方的默认值。','With max_completion_tokens or max_new_tokens configured, the dry run showed the limit, while the readiness report still displayed the provider default.'],
 fix:['让预检复用生成请求时选择参数的逻辑，兼容三种常用的输出上限字段。','I reused the request builder’s parameter selection logic so the check recognizes all three output limit keys.'],
 check:['分别用三种字段设置 1,024 tokens，核对预检和试运行的结果，再检查未配置上限时的默认行为。','Check each key with a limit of 1,024 tokens, compare the report with a dry run, and verify the unconfigured default.']},
 {name:'OpenSandbox',key:'sandbox',repo:'opensandbox-group/OpenSandbox',no:2257,language:'Go',color:'#28c9d6',
 brief:['修复目录扫描失败时，沙箱磁盘用量被误报为 0 的问题。','Prevent a failed directory scan from reporting zero disk usage for the sandbox.'],
 title:['扫描失败时，磁盘占用应该显示为 0 吗？','Should a failed disk scan report zero bytes?'],
 issue:['一次目录扫描失败后，监控仍会上报 0 字节。此时会话和文件可能都还存在，运维人员很难判断空间是否真的释放了。','A failed directory scan emitted a zero-byte reading even when active sessions and their files still existed. Operators could not tell if space had actually been freed.'],
 fix:['区分真正的空目录和扫描失败。采集失败时跳过这一次用量上报，继续报告会话数。扫描成功且目录为空时才报告 0。','I separated an empty directory from an unsuccessful scan. The collector skips an invalid usage observation while continuing to report active sessions. A valid empty directory still reports zero.'],
 check:['用 OpenTelemetry 依次检查空目录、有数据、扫描失败和恢复四个阶段，同时确认会话数持续可见。','An OpenTelemetry test follows four stages — empty, populated, scan failure and recovery — and checks that session counts remain visible.']},
];
const projectData=[
 {name:'RepoPilot',art:'repo',demo:'https://repopilot-z5tgpx7srge.qoder.zone',demoText:['在线体验','Try demo'],desc:['用依赖地图找到陌生仓库的入口，回到源码验证推断，再用挑战题检验理解。','Explore an unfamiliar codebase through its dependency map, verify ideas in the source, and check your understanding with challenges.']},
 {name:'FinMate',art:'fin',demo:'https://finmate.socialqiu.top',demoText:['静态演示','Sample demo'],desc:['对比持仓、设置跟踪提醒，收到提醒后查看依据并记下自己的判断。在线演示使用示例数据。','Compare holdings, set alerts, review the evidence and record a decision. The online demo uses sample data.']}
];
Object.assign(icons,{
 folder:'<path d="M2 7V5q0-2 2-2h5l3 3h8q2 0 2 2v11q0 2-2 2H4q-2 0-2-2Z"/><path d="M2 10h20"/>',
 pen:'<path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-7 2Z"/><path d="m4 15 5 5M14 5l5 5M3 19l2 2"/>',
 undo:'<path d="M3 5v6h6M3 11c3-5 11-7 15-2 4 4 2 10-4 11"/>',
 redo:'<path d="M21 5v6h-6m6 0C18 6 10 4 6 9c-4 4-2 10 4 11"/>',
 clear:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7"/>',
 eraser:'<path d="m3 13 10-10q1-1 2 0l6 6q1 1 0 2l-9 10H9l-6-6q-1-1 0-2ZM8 9l8 8m-6 4h12"/>',
 save:'<path d="M5 3h12l4 4v12q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm2 18v-8h10v8M8 3v5h7V3"/>'
});
const reader=$('#reader'),desk=$('#desk'),main=$('#main'),nav=$('.navlinks');
let en=new URLSearchParams(location.search).get('lang')==='en',dark=false,weeks=26;
const tx=(zh,eng)=>en?eng:zh;
const local=a=>a[en?1:0];
const numberOf=(n,s,p)=>n+' '+(n===1?s:p);
const prPath=item=>'https://github.com/'+item.repo+'/pull/'+item.no;
const mark=item=>`<span class="logo"><img src="${images[item.key]}" alt="">${item.name}</span><span class="merged">${i('merge')}#${item.no}</span>`;
const story=item=>`<div class="story-body"><p><strong>${tx('问题','Problem')}</strong>${local(item.issue)}</p>
 <p><strong>${tx('修复','Fix')}</strong>${local(item.fix)}</p>
 <p class="evidence"><strong>${tx('验证','Verification')}</strong>${local(item.check)}</p>
 ${link(prPath(item),i('github')+tx('查看 GitHub PR','View GitHub PR')+' #'+item.no,'open-link')}</div>`;
function readNote(index){
 const item=cases[index];
 reader.innerHTML=`<div class="card-head">${mark(item)}<button class="close" type="button" autofocus aria-label="${tx('关闭','Close')}">${i('close')}</button></div>
 <h2 class="story-heading" id="reader-title">${local(item.title)}</h2>${story(item)}`;
 reader.querySelector('.close').onclick=()=>reader.close();
 if (!reader.open) reader.showModal();
 reader.scrollTop=0;
}
reader.addEventListener('click',e=>{
 const rect=reader.getBoundingClientRect();
 if(e.target===reader&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))reader.close();
});
function plot(){
 const plotEl=$('#activity-plot');
 if(!plotEl)return;
 document.querySelectorAll('[data-weeks]').forEach(button=>button.setAttribute('aria-pressed',Number(button.dataset.weeks)===weeks));
 const {dates, counts, leading, columns} = calendarWindow(stats.days, weeks);
 const monthNames=en?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:Array.from({length:12},(_,k)=>(k+1)+'月');
 let months='',last=-100;
 const skip=weeks===53&&window.innerWidth<610?7:3;
 dates.forEach((d,j)=>{
   const month=Number(d.slice(5,7))-1,x=Math.floor((j+leading)/7);
   if(d.endsWith('-01')&&x-last>=skip&&x<columns-2){
     last=x;
     months+=`<span style="left:${x/columns*100}%">${monthNames[month]}</span>`;
   }
 });
 const level=n=>n===0?0:n<3?1:n<8?2:n<17?3:4;
 const total=counts.reduce((a,b)=>a+b,0);
 const daily=(d,n)=>d+' · '+tx(n+' 次贡献',numberOf(n,'contribution','contributions'));
 const intro=tx('共 <strong>'+total+'</strong> 次贡献','<strong>'+total+'</strong> contributions');
 const summary=tx('累计已合并 '+stats.merged+' 个 PR，覆盖 '+stats.repos+' 个仓库',
   numberOf(stats.merged,'merged PR','merged PRs')+' across '+numberOf(stats.repos,'repository','repositories'));
 const range=dates[0].replaceAll('-','.')+' – '+dates.at(-1).replaceAll('-','.');
 plotEl.innerHTML=`<div class="activity-summary"><span>${intro}</span><span class="date">${range}</span></div>
 <div class="map"><div class="cal-side" aria-hidden="true"><span></span><span>${tx('一','Mon')}</span><span></span><span>${tx('三','Wed')}</span><span></span><span>${tx('五','Fri')}</span><span></span></div>
 <div class="cal-days"><div class="cal-labels" aria-hidden="true">${months}</div>
 <div class="days${weeks===53?' year':''}" role="img" aria-label="${tx('贡献次数','Contributions')} · ${range} · ${total}" style="grid-template-columns:repeat(${columns},minmax(0,1fr))">
 ${'<span aria-hidden="true"></span>'.repeat(leading)}
 ${counts.map((n,k)=>`<span class="day" data-day="${k}" style="--level:var(--cell${level(n)})"></span>`).join('')}</div></div></div>
 <div class="chart-bottom"><span id="sighting">${summary}</span><div class="ramp">${tx('少','Less')}
 ${[0,1,2,3,4].map(k=>`<i style="--level:var(--cell${k})"></i>`).join('')}${tx('多','More')}</div></div>`;
 const grid=$('.days'),readout=$('#sighting');
 $('.cal-side').style.height=grid.offsetHeight+'px';
 function inspect(e){
   if(!e.target.matches('.day'))return;
   const n=+e.target.dataset.day;
   readout.textContent=daily(dates[n],counts[n]);
   grid.querySelector('.marked')?.classList.remove('marked');
   e.target.classList.add('marked');
 }
 grid.addEventListener('pointerover',inspect);
 grid.addEventListener('click',inspect);
 grid.addEventListener('pointerleave',()=>{readout.textContent=summary;grid.querySelector('.marked')?.classList.remove('marked')});
}


const menu=[['home','首页','Home'],['contributions','开源贡献','Open source'],['projects','个人项目','Projects'],['calendar','贡献日历','Activity']];
const scribble=`<svg viewBox="0 0 108 13" preserveAspectRatio="none" aria-hidden="true"><path d="M2 9Q38-1 105 5Q58 4 19 12Q54 6 98 9" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.8"/></svg>`;
const doodles=[
 '<path d="M21 2 27 14 40 16 31 25 33 39 21 32 8 38 10 25 1 15 15 14Z" fill="#ffce29" stroke="#181714" stroke-width="2.8" stroke-linejoin="round"/><path d="m32 5 4-4M38 10l4-2M6 6l4 3" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
 '<g stroke="#181714" stroke-width="2.7" stroke-linejoin="round" fill="#85bcff"><path d="M3 9Q3 7 6 7h10l4 5h16l1 23-33 1Z"/><path d="M4 36 9 17 40 16 36 35Z" fill="#b6d8ff"/></g><path d="M26 6V2m6 6 3-4m1 8 5-2" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
 '<g stroke="#191815" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9 37 8 39 36 5 38Z" fill="#fff6dc"/><path d="M4 9 37 8 38 17 5 18Z" fill="#ff806a"/><path d="M12 4v8m17-9v8M12 24h3m5 0h3m5-1h3m-18 7h3m5 0h3"/></g>'
];
const heading=(n,zh,eng,end)=>`<div class="headrow"><h2 class="title"><svg viewBox="0 0 42 42" aria-hidden="true">${doodles[n]}</svg>${tx(zh,eng)}${en?'':`<span class="caption" aria-hidden="true">${eng}</span>`}</h2>${end}</div>`;
function renderCalendar() {
 const section = $('#calendar');
 if (!stats) {
   const visit = link(board, tx('贡献看板','Dashboard'), 'section-link');
   section.innerHTML = heading(2,'贡献日历','Activity',visit);
   return;
 }
 section.innerHTML = `${heading(2,'贡献日历','Activity',`<div class="chart-opt" role="group" aria-label="${tx('显示时段','Time window')}"><button type="button" data-weeks="26">${tx('半年','6 mo')}</button><button type="button" data-weeks="53">${tx('全年','1 yr')}</button></div>`)}
 <div class="calendar"><div id="activity-plot"></div></div><div class="snapshot"><span>${tx('数据快照','Snapshot')} · ${stats.asOf}</span>${link(board,i('scope')+tx('探索贡献星图','Open source observatory'),'section-link')}</div>`;
 plot();
}
function render(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tx('Qiu 的开源涂鸦本','Qiu’s Sketchbook')+' · Jun516';
 $('#english').textContent=tx('EN','中文');
 hint($('#english'),tx('Switch to English','切换为中文'));
 nav.setAttribute('aria-label',tx('页面导航','Page navigation'));
 nav.innerHTML=menu.map(([id,zh,eng])=>`<a href="#${id}">${tx(zh,eng)}${scribble}</a>`).join('');
 $('.github').innerHTML=i('github')+'GitHub';
 theme();
 main.innerHTML=`<section class="hero" id="home">
 <div class="hero-copy">
 <h1 class="greeting">Hey, I'm <span class="name">Qiu!${scribble}</span><svg class="rays" viewBox="0 0 54 52" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="4.9"><path d="M6 24 10 5M19 30 34 12M29 41l20-5"/></g></svg></h1>
 <div class="job"><svg viewBox="0 0 320 48" preserveAspectRatio="none" aria-hidden="true"><path d="M5 4 58 3 182 1 299 3 315 1 314 5 320 6 316 14 319 17 314 25 318 33 312 39 315 43 264 45 130 43 7 47 5 43 0 44 5 36 0 33 5 27 2 23 7 15 3 13 6 9Z" fill="#ffda55"/><path d="M2 12 316 6M1 42 306 41" stroke="#ffcb1a" stroke-width="2" opacity=".66"/></svg>AI Agent Engineer</div>
 <p class="bio">${tx('我做 AI Agent 和开发者工具。<br>关注沙箱隔离、工具调用和长期记忆。','I build AI agents and developer tools, with a focus on sandbox isolation, tool calls and long-term memory.')}</p>
 <div class="buttons"><a class="ink-btn primary" href="#projects">${i('folder')}${tx('逛逛项目','My projects')}</a>
 <button type="button" class="ink-btn" id="draw" aria-haspopup="dialog">${i('pen')}${tx('随手涂鸦','Doodle')}</button>
 <div class="try" aria-hidden="true">Try it!<svg viewBox="0 0 79 39"><path d="M73 3C60 24 39 26 42 12S71 26 44 32Q20 36 5 17M4 32 4 15 22 17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
 </div><figure class="hero-picture"><img width="1536" height="1024" alt="${tx('戴着蓝色耳机敲代码的黑猫','A black cat in blue headphones, typing away')}" src="${images.cat}"></figure>
 </section>
 <section id="contributions" class="block">
 ${heading(0,'开源贡献','Open Source',link(listUrl,i('merge')+tx('全部已合并 PR','Merged PRs'),'section-link'))}
 <div class="cards">${cases.map((c,k)=>`<button type="button" class="note" data-case="${k}" aria-haspopup="dialog">
 <span class="card-head">${mark(c)}</span>
 <span class="desc">${local(c.brief)}</span>
 <span class="card-foot"><span class="meta"><span class="lang-dot" style="background:${c.color}"></span>${c.language}</span><span class="read">${i('book')}${tx('阅读手记','Read note')}</span></span>
 </button>`).join('')}</div>
 </section>
 <section id="projects" class="block">
 ${heading(1,'个人项目','Projects',link(github+'?tab=repositories',i('github')+tx('所有仓库','Repositories'),'section-link'))}
 <div class="projects">${projectData.map(project=>`<article class="project">
 <a href="${github}/${project.name}" class="sticker" aria-label="${project.name} · GitHub" target="_blank" rel="noopener noreferrer"></a>
 <div><h3>${link(github+'/'+project.name,project.name)}</h3><p>${local(project.desc)}</p>
 <div class="project-actions">${link(project.demo,i('view')+local(project.demoText),'open-link')}${link(github+'/'+project.name,i('github')+tx('查看源码','Source code'),'open-link')}</div></div>
 </article>`).join('')}</div></section>
 <section id="calendar" class="block">
 </section>`;
 $('.projects').style.setProperty('--sticker','url("'+images.stickers+'")');
 $('.footer').innerHTML=`<span class="signature">${i('star')}Thanks for stopping by!</span><div class="footlinks">${link(github,i('github')+' Jun516')}${link(board,tx('贡献看板','Dashboard'))}<a href="#home">${tx('回到顶部','Back to top')}</a></div>`;
 renderCalendar();scrollIndicator();
}
function hint(el,text){el.setAttribute('aria-label',text);el.title=text}
function theme(){
 document.documentElement.classList.toggle('night',dark);
 $('#theme').innerHTML=i(dark?'sun':'moon');
 hint($('#theme'),dark?tx('切换浅色','Switch to light theme'):tx('切换深色','Switch to dark theme'));
 $('meta[name="theme-color"]').setAttribute('content',dark?'#22232a':'#fffcf3');
}
function scrollIndicator(){
 const atEnd=window.innerHeight+scrollY>=document.documentElement.scrollHeight-3;
 const ids=menu.filter(([id])=>document.getElementById(id).getBoundingClientRect().top < $('header').offsetHeight+65);
 let active=atEnd?'calendar':(ids.at(-1)?.[0]||'home');
 if(atEnd&&location.hash==='#projects'&&$('#projects').getBoundingClientRect().top>=$('header').offsetHeight-10)active='projects';
 for(const a of nav.children){
   if(a.hash==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 }
}
$('#english').onclick=()=>{
 const selected=nav.querySelector('[aria-current]')?.hash;
 en=!en;
 const url=new URL(location.href);
 if(en) url.searchParams.set('lang','en');
 else url.searchParams.delete('lang');
 history.replaceState(null,'',url);
 render();
 if(selected&&selected!=='#home')$(selected).scrollIntoView({behavior:'instant'});
};
$('#theme').onclick=()=>{dark=!dark;theme()};
main.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.case!==undefined)openFragment('#note-'+cases[Number(b.dataset.case)].no);
 if(b.dataset.weeks){weeks=+b.dataset.weeks;plot()}
 if(b.id==='draw')openFragment('#draw');
};
const pad=$('#pad'),ctx=pad.getContext('2d');
const palette=[['#1b1a17','墨黑','Ink'],['#2852ee','钴蓝','Cobalt'],['#ff6846','橘红','Coral'],['#ffbd12','向日葵黄','Yellow'],['#149873','薄荷绿','Mint']];
let color=1,erase=false,paths=[],future=[],stroke=null;
function openDesk(){
 if(!paths.length&&!future.length){
   pad.height=window.matchMedia('(max-width:520px)').matches?1300:800;
   // CSS height:auto follows the intrinsic size on resize and orientation changes.
 }
 $('#desk-title').textContent=tx('随手涂鸦','Sketch pad');
 $('#desk .close').innerHTML=i('close');
 hint($('#desk .close'),tx('关闭','Close'));
 pad.setAttribute('aria-label',tx('用鼠标或手指在此画画','Draw here with a mouse or touch'));
 $('.swatches').innerHTML=palette.map(([hex,zh,eng],k)=>`<button type="button" data-color="${k}" style="--swatch:${hex}" aria-label="${tx(zh,eng)}" title="${tx(zh,eng)}"></button>`).join('');
 $('.edits').innerHTML=[['eraser','橡皮擦','Eraser'],['undo','撤销','Undo'],['redo','重做','Redo'],['clear','清空','Clear']].map(([id,zh,eng])=>`<button type="button" id="${id}" aria-label="${tx(zh,eng)}" title="${tx(zh,eng)}">${i(id)}</button>`).join('');
 $('#save').innerHTML=i('save')+tx('保存图片','Save PNG');
 desk.showModal();buttons();paint();
}
function buttons(){
 if(!desk.open)return;
 document.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',!erase&&Number(b.dataset.color)===color));
 $('#eraser').setAttribute('aria-pressed',erase);
 $('#undo').disabled=!paths.length;$('#redo').disabled=!future.length;
 const blank=!paths.length||paths.at(-1).clear;
 $('#clear').disabled=blank;$('#save').disabled=blank;
}
function paint(){
 ctx.fillStyle='#fffdf4';ctx.fillRect(0,0,pad.width,pad.height);
 ctx.lineCap='round';ctx.lineJoin='round';
 const strokes=stroke?[...paths,stroke]:paths;
 const start=strokes.findLastIndex(x=>x.clear);
 for(let j=start+1;j<strokes.length;j++){
   const {points,ink,size}=strokes[j];
   ctx.lineWidth=size;ctx.strokeStyle=ink;ctx.beginPath();
   ctx.moveTo(...points[0]);
   if(points.length===1)ctx.lineTo(points[0][0]+.1,points[0][1]);
   else for(let m=1;m<points.length;m++)ctx.lineTo(...points[m]);
   ctx.stroke();
 }
}
function xy(e){
 const r=pad.getBoundingClientRect();
 return [(e.clientX-r.left)*pad.width/r.width,(e.clientY-r.top)*pad.height/r.height];
}
pad.onpointerdown=e=>{
 if(stroke||e.button!==0)return;
 pad.setPointerCapture(e.pointerId);
 stroke={id:e.pointerId,points:[xy(e)],ink:erase?'#fffdf4':palette[color][0],size:erase?Math.max(53,Math.ceil(25*pad.width/pad.clientWidth)):Math.max(10,Math.ceil(3.6*pad.width/pad.clientWidth))};
 paint();
};
pad.onpointermove=e=>{
 if(stroke?.id!==e.pointerId)return;
 stroke.points.push(xy(e));paint();
};
function finish(e){
 if(!stroke||e&&stroke.id!==e.pointerId)return;
 paths.push(stroke);stroke=null;future=[];buttons();
}
pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=finish;
desk.addEventListener('close',()=>finish());
desk.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b){
   const r=desk.getBoundingClientRect();
   if(e.target===desk&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))desk.close();
   return;
 }
 if(b.classList.contains('close')){desk.close();return}
 if(b.dataset.color!==undefined){color=Number(b.dataset.color);erase=false}
 if(b.id==='eraser')erase=!erase;
 if(b.id==='clear'){paths.push({clear:true});future=[]}
 if(b.id==='undo'&&paths.length)future.push(paths.pop());
 if(b.id==='redo'&&future.length)paths.push(future.pop());
 if(b.id==='save'){
    const a=document.createElement('a');
    a.href=pad.toDataURL('image/png');a.download='Qiu-sketch.png';a.click();
 }
 paint();buttons();
});
desk.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
   e.preventDefault();$(e.shiftKey?'#redo':'#undo').click();
 }
});
async function loadCalendar() {
  try {
    const response = await fetch('../data/github.json', { cache: 'no-store' });
    if (!response.ok) return;
    stats = readSnapshot(await response.json());
  } catch {
    // Local previews and failed builds can lack a snapshot. Leave the dashboard link in place.
    return;
  }
  if (stats) {
    renderCalendar();
    scrollIndicator();
  }
}

let busy=0;
// Direct links from the profile can open a specific note or the canvas.
// A close event is queued, so check the current hash before clearing it.
function followFragment() {
  const hash = location.hash;
  const note = cases.findIndex(item => hash === '#note-' + item.no);
  if (desk.open && hash !== '#draw') desk.close();
  if (reader.open && note < 0) reader.close();
  if (hash === '#draw' && !desk.open) {
    desk.dataset.fragment = hash;
    openDesk();
  } else if (note >= 0) {
    reader.dataset.fragment = hash;
    readNote(note);
  }
  scrollIndicator();
}
function openFragment(hash) {
  history.replaceState(null, '', hash);
  followFragment();
}
for (const modal of [desk, reader]) {
  modal.addEventListener('close', () => {
    if (!modal.open && location.hash === modal.dataset.fragment) {
      history.replaceState(null, '', location.pathname + location.search);
      scrollIndicator();
    }
  });
}
window.addEventListener('hashchange', followFragment);

window.addEventListener('scroll',scrollIndicator,{passive:true});
window.addEventListener('resize',()=>{
 cancelAnimationFrame(busy);busy=requestAnimationFrame(()=>{plot();scrollIndicator()});
});
render();
followFragment();
loadCalendar();
document.fonts.ready.then(()=>{plot();scrollIndicator()});
