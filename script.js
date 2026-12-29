(function(){
/* ===== CONFIG: paste your Spotify playlist link here to load it for every visitor ===== */
var SPOTIFY_URL='https://open.spotify.com/playlist/1yUbNSLasc3yeXSNR20WrO?si=b081fdfd063d45a7';
var $=function(i){return document.getElementById(i)},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* name letters */
var k=0;[].forEach.call($('name').children,function(r){var t=r.textContent;r.textContent='';r.setAttribute('aria-hidden','true');t.split('').forEach(function(c){var b=document.createElement('b');b.textContent=c;b.style.setProperty('--i',k++);r.appendChild(b)})});
/* ticker + chips */
var w=['AI agents','Python','LangChain','RAG','n8n','Playwright','Ollama','FastAPI','OCR','Groq'],h='';for(var i=0;i<2;i++)w.forEach(function(x){h+=x+'<span>✦</span>'});$('mq').innerHTML=h+h;
['Python','Bash','PHP','AI agents','Tool calling','Multi-agent workflows','LangChain','RAG','Vector embeddings','Prompt engineering','NLP','OCR','Vision-language models','n8n','Playwright','Ollama','Groq','ChromaDB','FastAPI','API integration','Streamlit','React basics','MySQL','PostgreSQL','Firestore','Git','AWS CLI basics'].forEach(function(x){var s=document.createElement('span');s.textContent=x;$('chips').appendChild(s)});
/* cursor + hero parallax */
var cu=$('cur'),c2=$('cur2'),mx=0,my=0,cx=0,cy=0,rx=0,ry=0,underEl=document.querySelector('.under');
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;var bg=!!e.target.closest('a,button,.card,.chips span,.car,.exh,.dot,.stop,.nd');cu.classList.toggle('big',bg);c2.classList.toggle('big',bg);
 if(underEl&&!document.body.classList.contains('calm')){underEl.style.setProperty('--px',(mx/innerWidth-.5).toFixed(3));underEl.style.setProperty('--py',(my/innerHeight-.5).toFixed(3))}});
(function lp(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cu.style.transform='translate('+cx+'px,'+cy+'px)';rx+=(mx-rx)*.09;ry+=(my-ry)*.09;c2.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(lp)})();
/* hero tear + car + interactive honk */
var paper=$('paper'),hero=$('top'),car=$('car');
function tear(){var r=hero.getBoundingClientRect(),p=Math.min(Math.max(-r.top/(hero.offsetHeight-innerHeight),0),1);
 paper.style.transform='translateY('+(-p*118)+'%) rotate('+(-p*1.4)+'deg)';car.style.setProperty('--cx',(p*(innerWidth+300)*.9)+'px')}
function honkCar(){
 car.classList.remove('honk','flash');void car.offsetWidth;car.classList.add('honk','flash');
 setTimeout(function(){car.classList.remove('flash')},460);setTimeout(function(){car.classList.remove('honk')},400);
 if(!document.body.classList.contains('calm')){
  var cr=car.getBoundingClientRect(),pr=paper.getBoundingClientRect();
  for(var i=0;i<2;i++){(function(d){setTimeout(function(){var pf=document.createElement('span');pf.className='puff';pf.style.left=(cr.left-pr.left+6)+'px';pf.style.top=(cr.bottom-pr.top-18)+'px';paper.appendChild(pf);setTimeout(function(){pf.remove()},900)},d)})(i*120)}
 }
 try{var A=new (window.AudioContext||window.webkitAudioContext)(),t=A.currentTime;[392,493.88].forEach(function(freq){var o=A.createOscillator(),g=A.createGain();o.type='triangle';o.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.08,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.14);g.gain.setValueAtTime(.001,t+.18);g.gain.exponentialRampToValueAtTime(.08,t+.2);g.gain.exponentialRampToValueAtTime(.0001,t+.34);o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+.36)})}catch(e){}
}
car.onclick=honkCar;car.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();honkCar()}};
/* BugScout live status */
var bsStat=$('bs-stat'),bsSteps=['[exploring DOM]','[scanning routes]','[capturing trace]','[writing report]'],bsIdx=0;
setInterval(function(){if(!bsStat||document.body.classList.contains('calm'))return;bsIdx=(bsIdx+1)%bsSteps.length;bsStat.textContent=bsSteps[bsIdx]},2400);
/* reveal + counters */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');io.unobserve(t);
 if(t.classList.contains('stats'))[].forEach.call(t.querySelectorAll('b'),function(b){var n=+b.dataset.n,s=b.dataset.s||'',st=performance.now();(function f(now){var q=Math.min((now-st)/1400,1);b.innerHTML=(Math.round(n*(1-Math.pow(1-q,3)))+s).split('').map(function(c){return '<span class="dg">'+c+'</span>'}).join('');if(q<1)requestAnimationFrame(f)})(st)})})},{threshold:.25});
document.querySelectorAll('.ttl,.ul,.stats').forEach(function(x){io.observe(x)});
/* tilt + metallic glare */
document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.card');if(!c||e.pointerType==='touch')return;var r=c.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,x=px/r.width-.5,y=py/r.height-.5;c.style.setProperty('--mx',px+'px');c.style.setProperty('--my',py+'px');c.style.transform='rotateY('+x*10+'deg) rotateX('+-y*10+'deg) translateY(-6px)'});
document.addEventListener('pointerout',function(e){var c=e.target.closest&&e.target.closest('.card');if(c)c.style.transform=''});
/* garage */
var P=[['CREDASYS','AI credit-risk evaluation for the YUVAAN hackathon. LLMs and OCR read financial documents and assess corporate creditworthiness.','LLM·LangChain·OCR·PostgreSQL','A',2026,1],['MindForge','Context-aware doubt-resolution assistant with a React front end, FastAPI back end, ChromaDB and Groq Llama 3.','RAG·FastAPI·React·ChromaDB','A',2026,1],['BugScout','A local-first autonomous testing agent that safely explores web applications, detects functional and UI issues, captures evidence, and generates detailed bug reports.','Python·Playwright·Chromium·Ollama','U',2026,1],['OPTIMUS','Voice-activated desktop assistant with a glassmorphic UI, live hardware telemetry and system automation.','Python·Voice·Automation','U',2026],['Thumbnail-generator','Multi-agent n8n workflow that researches a topic and drafts thumbnail prompts for YouTube pre-production.','n8n·Groq·LangChain','U',2026],['AI_StoryTeller','Turns an image into a short story: BLIP captions the picture, Google Gemini writes the narrative.','BLIP·Gemini·FastAPI','A',2026],['BodhAI','Academic research chatbot with multi-session memory, retrieval from Tavily, arXiv and Wikipedia, and study-only guardrails.','Streamlit·Tavily·arXiv','A',2026],['ecoassist','RAG assistant that explains sustainability policies in plain language.','RAG·Streamlit','A',2026],['RAG-BOT','Question-answering bot that retrieves from your own documents before it answers.','RAG·Vector DB','A',2025],['ISL-Project','Recognises Indian Sign Language hand gestures with computer vision and machine learning.','OpenCV·ML','A',2025],['ai-resume-parser','Pulls skills, experience and contact details out of resumes as structured data.','Python·NLP','A',2026],['chatbot','OMEN, a Streamlit chatbot running on GPT-4o-mini.','Streamlit·OpenAI','A',2025],['jarivs','Jarvis: a Python assistant that automates everyday tasks and system operations.','Python·Scripting','U',2025],['QR-generator','Flask app that turns any link or text into a downloadable QR code, deployed on Render.','Flask·Gunicorn','W',2026],['NEXUS','E-learning platform with content management and progress tracking, on PHP and MySQL.','PHP·MySQL','W',2026],['finance_tracker','Command-line tracker for transactions, balances and spending patterns.','Python·CLI','U',2026],['attendance-calculator','Works out your attendance percentage and how many classes you still need.','Python·CLI','U',2025],['Astral-Rift','Local co-op roguelite space shooter in Godot 4. Survive asteroid waves and trigger rift ultimates together.','Godot·C#','G',2026]];
var C=[['All',''],['AI and LLM','A'],['Automation','U'],['Web','W'],['Games','G']],cat='';
function draw(){var g=$('g');g.innerHTML='';P.forEach(function(p){if(cat&&p[3]!==cat)return;var a=document.createElement('a');a.className='card'+(p[5]?' f':'');a.href='https://github.com/SouravLenka/'+p[0];a.target='_blank';a.rel='noopener';
 a.innerHTML='<h3></h3><small></small><p></p><div class="tg"></div><div class="meta"><span></span><b>Open on GitHub</b></div>';var q=a.children;q[0].textContent=p[0].replace(/[_-]/g,' ');q[1].textContent=p[5]?'Featured':'';q[2].textContent=p[1];p[2].split('·').forEach(function(t){var i=document.createElement('i');i.textContent=t;q[3].appendChild(i)});q[4].firstChild.textContent=p[4];if(!p[5])q[1].remove();g.appendChild(a)})}
C.forEach(function(c,i){var b=document.createElement('button');b.textContent=c[0];b.setAttribute('aria-pressed',i===0);b.onclick=function(){cat=c[1];[].forEach.call($('fl').children,function(x){x.setAttribute('aria-pressed',x===b)});draw()};$('fl').appendChild(b)});draw();
var L=$('lang');[['Python',16],['JavaScript',7],['HTML',4],['PHP',1],['Java',1],['C#',1]].forEach(function(l){var r=document.createElement('div');r.className='r';r.innerHTML='<span>'+l[0]+'</span><div class="t"><i style="--w:'+l[1]/16*100+'%"></i></div><span>'+l[1]+'</span>';L.appendChild(r)});io.observe(L);
/* intro + LFA digital rpm + top bar */
(function(){var h='';for(var i=0;i<=10;i++){var a=(-135+i*27)*Math.PI/180,s1=Math.sin(a),c1=Math.cos(a);h+='<line x1="'+(100+70*s1)+'" y1="'+(100-70*c1)+'" x2="'+(100+78*s1)+'" y2="'+(100-78*c1)+'" stroke-width="2"/><text x="'+(100+58*s1)+'" y="'+(100-58*c1+3)+'" stroke="none">'+i+'</text>'}$('tk').innerHTML=h})();
var intro=$('intro'),rpmEl=$('rpm'),gearEl=$('gear'),rpmRun=true;
(function sweepRpm(t0){if(!rpmRun||!rpmEl||rm)return;var p=Math.min((performance.now()-t0)/2600,1),v=p<.45?Math.round((p/.45)*9000):Math.round(9000-((p-.45)/.55)*7900);
 rpmEl.textContent=('0000'+v).slice(-4);if(gearEl)gearEl.textContent=p<.15?'N':p<.45?(v>6500?'2':'1'):'N';if(p<1)requestAnimationFrame(function(){sweepRpm(t0)})})(performance.now());
function leave(){if(!intro)return;rpmRun=false;intro.classList.add('go');document.body.classList.add('ready');var x=intro;intro=null;setTimeout(function(){x.remove()},1000)}
setTimeout(leave,3200);if(rm)leave();
$('st').onclick=function(){try{var A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),g=A.createGain(),t=A.currentTime;o.type='sawtooth';o.frequency.setValueAtTime(60,t);o.frequency.exponentialRampToValueAtTime(240,t+.7);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.9);o.connect(g);g.connect(A.destination);o.start();o.stop(t+1)}catch(e){}leave()};
var sh=$('shift'),LD=[];for(var li=0;li<22;li++){var ld=document.createElement('i');ld.className=li<9?'a':li<17?'b':'c';sh.appendChild(ld);LD.push(ld)}
var navLinks=[].slice.call(document.querySelectorAll('nav a[href^="#"]'));
function bar(){var h=document.documentElement,p=Math.min(scrollY/(h.scrollHeight-innerHeight),1),n=Math.ceil(p*LD.length);LD.forEach(function(l,i){l.classList.toggle('on',i<n)});sh.classList.toggle('max',p>.985);
 var curId='#top';navLinks.forEach(function(a){var sec=document.querySelector(a.getAttribute('href'));if(sec&&sec.getBoundingClientRect().top<=innerHeight*.35)curId=a.getAttribute('href')});
 navLinks.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')===curId&&curId!=='#top')})}bar();
addEventListener('scroll',bar,{passive:true});
/* timeline road */
var T=[['2020','Class X begins','Started Class X at Guru Nanak Public School (CBSE).'],['2021','Class X done, Class XI begins','Finished Class X and started Class XI.'],['2022','Class XI done, Class XII begins','Finished Class XI and started Class XII.'],['2023','Class XII done, B.Tech begins','Finished Class XII (CBSE), then started B.Tech in Computer Science and Engineering at GIET University, Gunupur.'],['Mar 2024','YHills web internship','Two months of web development, 1 Mar to 30 Apr, with a project completion certificate.'],['Jun 2024','Oasis Infobyte internship','AICTE OIB-SIP in web development and design, 20 Jun to 20 Jul. Named a Star Performer.'],['Mar 2025','Python, prompts and data','Google Crash Course on Python, a ChatGPT bootcamp and a Tata data visualisation program.'],['Jun 2025','NSPCL summer internship','NTPC-SAIL Power, Rourkela. C&I department, networking of the DDCMIS system (2 Jun to 1 Jul).'],['Jul 2025','Jarvis','A Python assistant for everyday system tasks and automation.'],['Aug 2025','Firebase and Git','Firebase Studio bootcamp, Google Introduction to Git and GitHub, and Troubleshooting and Debugging.'],['Sep 2025','Google Student Ambassador','Joined the Google Student Ambassador Program on campus.'],['Nov 2025','RAG-BOT','A question-answering bot that retrieves from custom documents.'],['Dec 2025','1M1B AI + Sustainability','Six-week virtual internship with AICTE and IBM SkillsBuild: responsible AI, Agentic AI and RAG.'],['Jan 2026','Google AI-ML internship','Ten-week virtual internship with AICTE, EduSkills and Google for Developers.'],['Feb 2026','KodeKloud RAG course','Finished the YouTube Labs RAG Crash Course on 13 Feb.'],['2026','Credasys at YUVAAN','National AI/ML Hackathon, IIT Hyderabad × Vivriti Capital, with Team Quattro.'],['Apr 2026','Google IT Automation','All six courses of the Professional Certificate done on 1 Apr. IBM Getting Started with AI came on 27 Mar.'],['May 2026','OPTIMUS','Voice-activated desktop assistant with a glassmorphic UI and live hardware stats.'],['Dec 2026','BugScout','A local-first testing agent that explores web apps and reports bugs.'],['2027','Graduating','1000+ GitHub commits so far. Ready for a first full-time role.']];
var rail=$('rail'),pin=$('pin'),tw=$('journey'),prog=$('prog'),total=0,vw=0,path,len,mark,stops=[],dots=[];
var midY=0,clr,mk2,jYr=$('j-yr'),jLbl=$('j-lbl');
function jumpToStop(x){var tx=Math.max(0,Math.min(x-vw*.5,total-vw)),p=total>vw?tx/(total-vw):0,twTop=scrollY+tw.getBoundingClientRect().top;scrollTo({top:twTop+p*(tw.offsetHeight-innerHeight),behavior:rm?'auto':'smooth'})}
function build(){vw=innerWidth;var H=innerHeight,gap=Math.max(340,vw*.3),mid=H*.62;midY=mid;total=T.length*gap+vw*.4;rail.style.width=total+'px';rail.innerHTML='';stops=[];dots=[];
 var rl='',x;for(x=0;x<=total;x+=46)rl+='<line x1="'+x+'" x2="'+x+'" y1="'+(mid-16)+'" y2="'+(mid+16)+'"/>';
 var lad='<g stroke-width="6" stroke-linecap="round"><line x1="0" x2="'+total+'" y1="'+(mid-16)+'" y2="'+(mid-16)+'"/><line x1="0" x2="'+total+'" y1="'+(mid+16)+'" y2="'+(mid+16)+'"/></g><g stroke-width="4">'+rl+'</g>';
 var sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',total);sv.setAttribute('height',H);
 sv.innerHTML='<g stroke="#ffffff30">'+lad+'</g><clipPath id="cl"><rect id="clr" x="0" y="0" width="0" height="'+H+'"/></clipPath><g stroke="#81c4ff" clip-path="url(#cl)">'+lad+'</g><g id="mk"><use href="#wh" x="-26" y="-26" width="52" height="52"/></g>';rail.appendChild(sv);clr=sv.querySelector('#clr');mk2=sv.querySelector('#mk');
 T.forEach(function(t,i){var x=vw*.12+i*gap,up=i%2===0,e=document.createElement('div');e.className='stop cp';e.style.left=x+'px';e.style.top=(up?mid-212:mid+44)+'px';e.innerHTML='<small class="km">KM '+('0'+(i+1)).slice(-2)+'</small><time>'+t[0]+'</time><h3>'+t[1]+'</h3><p>'+t[2]+'</p>';e.onclick=function(){jumpToStop(x)};rail.appendChild(e);stops.push([e,x,t]);
  var dt=document.createElement('div');dt.className='dot';dt.style.left=x+'px';dt.style.top=mid+'px';dt.title=t[0]+' · '+t[1];dt.onclick=function(){jumpToStop(x)};rail.appendChild(dt);dots.push([dt,x])});
 tw.style.height=(total-vw+H*1.2)+'px';roll()}
function roll(){var r=tw.getBoundingClientRect(),p=Math.min(Math.max(-r.top/(tw.offsetHeight-innerHeight),0),1),tx=p*(total-vw);rail.style.transform='translateX('+-tx+'px)';prog.style.width=p*100+'%';
 var px=tx+vw*.5;clr.setAttribute('width',px);mk2.setAttribute('transform','translate('+px+','+midY+') rotate('+px*.5+')');
 var active=T[0];
 stops.forEach(function(s,idx){var on=s[1]<tx+vw*.5+gapPad();s[0].classList.toggle('on',on);if(s[1]<=px+40)active=s[2];if(dots[idx])dots[idx][0].classList.toggle('passed',s[1]<=px+10)});
 if(jYr&&active){jYr.textContent=active[0];jLbl.textContent=active[1]}}
function gapPad(){return vw*.25}
/* books */
var B=[['Google IT Automation with Python','Google · Coursera Professional Certificate','Six courses, finished 1 Apr 2026: Crash Course on Python, Using Python to Interact with the Operating System, Introduction to Git and GitHub, Troubleshooting and Debugging Techniques, Configuration Management and the Cloud, and Automating Real-World Tasks with Python.','#1c69d4',250,'','Google IT Automation'],
['Google AI-ML Virtual Internship','AICTE · EduSkills · Google for Developers','A 10-week virtual internship, January to March 2026.','#0a2a5e',236,'','Google AI-ML Internship'],
['AI for Sustainability Virtual Internship','1M1B · AICTE · IBM SkillsBuild','Six weeks, 8 Dec 2025 to 19 Jan 2026. Practical work in AI, responsible AI, and Agentic AI and RAG systems tied to the UN SDGs.','#e22718',226,'','1M1B AI Internship'],
['Getting Started with Artificial Intelligence','IBM SkillsBuild','Issued 27 Mar 2026.','#81c4ff',216,'https://www.credly.com/badges/b3d26a12-896f-4040-a19a-0b65a43d0e94','IBM Intro to AI'],
['Introduction to Retrieval-Augmented Generation','IBM SkillsBuild digital badge','Badge for the RAG fundamentals course.','#1c69d4',206,'','IBM Intro to RAG'],
['Unleashing the Power of AI Agents','IBM SkillsBuild digital badge','Badge for the AI agents course.','#0a2a5e',200,'','IBM AI Agents'],
['YouTube Labs: RAG Crash Course','KodeKloud','Completed 13 Feb 2026.','#14181f',196,'','KodeKloud RAG'],
['AWS DevOps track','AWS Training and Certification','Five short courses: Cloud Security Essentials for Executives (Sep 2024), Getting Started with DevOps on AWS (Oct 2024), AWS CLI Basics (Nov 2024), Advanced Testing Practices Using AWS DevOps Tools (May 2025) and Improve Code Quality with Amazon CodeGuru Reviewer (Aug 2025).','#e22718',232,'','AWS DevOps track'],
['The Joy of Computing using Python','NPTEL · 12 weeks','January to April 2025.','#81c4ff',212,'','NPTEL Python'],
['Industry 4.0 and Industrial IoT','NPTEL · 12 weeks','January to April 2026.','#14181f',206,'','NPTEL Industry 4.0'],
['National AI/ML Hackathon','YUVAAN · IIT Hyderabad × Vivriti Capital','Participated with Team Quattro from GIET University.','#e22718',222,'','YUVAAN Hackathon'],
['Oasis Infobyte Internship','AICTE OIB-SIP','One month of web development and design, 20 Jun to 20 Jul 2024, with a Star Performer appreciation certificate.','#1c69d4',216,'','Oasis Infobyte'],
['YHills Web Development Internship','YHills','Two months, 1 Mar to 30 Apr 2024, plus a project completion certificate.','#0a2a5e',206,'','YHills Internship'],
['NSPCL Summer Internship','NTPC-SAIL Power Company, Rourkela','2 Jun to 1 Jul 2025 in the C&I department, learning how the DDCMIS system is networked.','#81c4ff',202,'','NSPCL Internship'],
['Python Coder','Kaggle badge','Python skills badge.','#14181f',186,'','Kaggle Python'],
['ChatGPT, Figma and Firebase Studio bootcamps','Lets Upgrade with GDG MAD','Three-day bootcamps in 2025: ChatGPT (Feb), Figma (Mar) and Firebase Studio (Aug).','#e22718',216,'','Lets Upgrade Bootcamps'],
['Git Basics and the Complete Git and GitHub course','CodeSignal and Geekster','Git Basics (1 Apr 2025) and the Complete Git and GitHub course (18 Jun 2025).','#1c69d4',196,'','Git courses'],
['Google Student Ambassador','Google Student Ambassador Program','Campus ambassador badge, September 2025.','#0a2a5e',190,'','Google Ambassador'],
['Data Visualisation: Empowering Business with Effective Insights','Tata virtual experience','Completed February to March 2025.','#81c4ff',182,'','Tata Data Viz']];
var bookEls=[],bookIdx=-1;
function selectBook(i,scrollIt){bookIdx=(i+B.length)%B.length;var b=B[bookIdx];
 bookEls.forEach(function(x,j){x.setAttribute('aria-pressed',j===bookIdx?'true':'false')});
 $('det').querySelector('h3').textContent=b[0];
 var body=$('det-body');body.innerHTML='<p></p><p></p>';body.children[0].textContent=b[1];body.children[1].textContent=b[2];
 if(b[5]){var a=document.createElement('a');a.href=b[5];a.target='_blank';a.rel='noopener';a.textContent='Verify this badge ↗';a.style.color='var(--blue)';body.appendChild(a)}
 if(scrollIt&&bookEls[bookIdx])bookEls[bookIdx].scrollIntoView({behavior:rm?'auto':'smooth',inline:'center',block:'nearest'})}
B.forEach(function(b,i){var e=document.createElement('button');e.className='book';e.textContent=b[6]||b[0];e.setAttribute('aria-label',b[0]);e.style.background=b[3];e.style.height=b[4]+'px';if(b[3]==='#81c4ff')e.style.color='#0a2a5e';
 e.onclick=function(){selectBook(i,false)};bookEls.push(e);$('books').appendChild(e)});
(function(){var bk=document.createElement('div');bk.className='bookend';bk.setAttribute('aria-hidden','true');bk.innerHTML='<svg viewBox="0 0 60 130" width="54" height="122"><rect x="4" y="114" width="52" height="12" rx="2" fill="#14181f"/><rect x="8" y="16" width="6" height="98" fill="#1c69d4"/><rect x="20" y="34" width="28" height="32" rx="4" fill="#9aa6b6" stroke="#14181f" stroke-width="2"/><line x1="20" y1="42" x2="48" y2="42" stroke="#14181f" stroke-width="2"/><line x1="20" y1="48" x2="48" y2="48" stroke="#14181f" stroke-width="2"/><rect x="30" y="66" width="8" height="48" fill="#6f7a8a"/><circle cx="34" cy="50" r="5" fill="#e22718"/></svg>';$('books').appendChild(bk)})();
$('prev-book').onclick=function(){selectBook(bookIdx<0?B.length-1:bookIdx-1,true)};
$('next-book').onclick=function(){selectBook(bookIdx<0?0:bookIdx+1,true)};
$('rnd-book').onclick=function(){var n=Math.floor(Math.random()*B.length);if(B.length>1&&n===bookIdx)n=(n+1)%B.length;selectBook(n,true)};
['Cyber Security workshop, Oct 2023 (CYBERYAAN)','Blockchain bootcamp, Jan 2025 (IDS)','Introduction to Critical Infrastructure Protection (OPSWAT)','Academic Writing Skills (IIT Bhubaneswar)','DevOps workshop, Aug 2025','Privacy and Security in Online Social Media (NPTEL)'].forEach(function(t){var c=document.createElement('span');c.textContent=t;$('more').appendChild(c)});
/* key + exhaust easter egg */
var say=$('say'),fobLed=$('fob-led');
function flashFob(){if(!fobLed)return;fobLed.classList.add('flash');setTimeout(function(){fobLed.classList.remove('flash')},360)}
document.querySelectorAll('.fob a').forEach(function(a){a.onclick=function(){flashFob();say.textContent=a.dataset.say}});
$('copy').onclick=function(){flashFob();var m='lenkasourav09@gmail.com';try{navigator.clipboard.writeText(m).then(function(){say.textContent='Email copied'},function(){say.textContent=m})}catch(e){say.textContent=m}};
var exh=$('exh');
function revExhaust(){
 if(!exh)return;exh.classList.add('rev');sh.classList.add('max');
 if(say)say.textContent='9,000 RPM — Lexus LFA V10 exhaust note';
 setTimeout(function(){exh.classList.remove('rev');bar()},950);
 try{var A=new (window.AudioContext||window.webkitAudioContext)(),t=A.currentTime,g=A.createGain();
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.11,t+.15);g.gain.exponentialRampToValueAtTime(.09,t+.55);g.gain.exponentialRampToValueAtTime(.0001,t+.95);g.connect(A.destination);
  [75,112.5].forEach(function(base){var o=A.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(base,t);o.frequency.exponentialRampToValueAtTime(base*5.2,t+.48);o.frequency.exponentialRampToValueAtTime(base*1.6,t+.92);o.connect(g);o.start(t);o.stop(t+.96)})}catch(e){}
}
if(exh){exh.onclick=revExhaust;exh.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();revExhaust()}}}
/* radio */
var st=[
 {f:'98.1',n:'Focus mode',s:[0,3,7,10,7,3],b:260,rds:'SYNTH ARPEGGIO · A MINOR'},
 {f:'101.5',n:'Night drive',s:[0,7,12,7,3,10,5,8],b:185,rds:'OUTRUN BASSLINE · HIGHWAY CRUISE'},
 {f:'93.7',n:'Automation beat',s:[0,0,12,0,7,0,10,0],b:290,rds:'8-BIT PULSE · PIPELINE LOOP'},
 {f:'104.3',n:'Slow lane',s:[0,5,9,12,9,5],b:390,rds:'WARM RHODES · LATE NIGHT'},
 {f:'107.9',n:'LFA Redline',s:[0,4,7,11,12,11,7,4],b:165,rds:'V10 HARMONICS · 9,000 RPM'}
];
var cur=0,pl=false,ctx,masterG,bassF,eqF,engNodes=null,tm,secTm,secElap=0,sp=0;
var bassOn=true,engOn=false,eqModes=['DRIVE','NIGHT','FLAT'],eqIdx=0;
var pre=$('pre'),pw=$('pw'),rb=$('rbox'),bars=$('bars'),volEl=$('vol'),bpmEl=$('bpm'),rdsTxt=$('rds-txt'),rdsMode=$('rds-mode'),rTimer=$('r-timer'),rimBtn=$('rim-btn'),rimState=$('rim-state'),volPct=$('vol-pct');
st.forEach(function(x,i){var b=document.createElement('button');b.textContent=i+1;b.setAttribute('aria-label','Station '+(i+1)+', '+x.n);b.setAttribute('aria-pressed',i===0);b.onclick=function(){pick(i)};pre.appendChild(b)});
function fmtTime(sec){var m=Math.floor(sec/60),s=sec%60;return ('0'+m).slice(-2)+':'+('0'+s).slice(-2)}
function setBars(active,step){if(!bars)return;[].forEach.call(bars.children,function(el,idx){
 var h=6;if(active){var curve=1-Math.abs((idx-5.5)/6.5)*0.45;h=Math.round((10+Math.random()*28)*curve+(step%2===0&&idx<4?6:0))}
 el.style.setProperty('--h',Math.min(h,38)+'px')})}
function updateEqNodes(){if(!ctx||!bassF||!eqF)return;
 bassF.type='lowshelf';bassF.frequency.value=120;bassF.gain.value=bassOn?7:0;
 var m=eqModes[eqIdx];
 if(m==='DRIVE'){eqF.type='peaking';eqF.frequency.value=1800;eqF.Q.value=.9;eqF.gain.value=3.5}
 else if(m==='NIGHT'){eqF.type='lowpass';eqF.frequency.value=2200;eqF.Q.value=.7;eqF.gain.value=0}
 else{eqF.type='peaking';eqF.frequency.value=1000;eqF.gain.value=0}
 if(rdsMode)rdsMode.textContent='STEREO · EQ '+m+(bassOn?' · +BASS':'')}
function fmStatic(){if(!ctx||!masterG)return;try{
 var len=Math.floor(ctx.sampleRate*.11),buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
 for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*.35;
 var src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime;
 src.buffer=buf;bp.type='bandpass';bp.frequency.value=1600;bp.Q.value=.8;
 g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+.11);
 src.connect(bp);bp.connect(g);g.connect(masterG);src.start(t)}catch(e){}}
function startEngineHum(){stopEngineHum();if(!ctx||!masterG||!engOn||!pl)return;try{
 var lp=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime;
 lp.type='lowpass';lp.frequency.value=160;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.14,t+.3);
 lp.connect(g);g.connect(masterG);
 var o1=ctx.createOscillator(),o2=ctx.createOscillator();
 o1.type='sawtooth';o1.frequency.value=56;o2.type='triangle';o2.frequency.value=84;
 o1.connect(lp);o2.connect(lp);o1.start(t);o2.start(t);
 engNodes={o1:o1,o2:o2,g:g}}catch(e){}}
function stopEngineHum(){if(!engNodes)return;try{engNodes.o1.stop();engNodes.o2.stop();engNodes.g.disconnect()}catch(e){}engNodes=null}
function pick(i){cur=(i+st.length)%st.length;sp=0;[].forEach.call(pre.children,function(b,j){b.setAttribute('aria-pressed',j===cur)});
 $('freq').textContent=st[cur].f;$('stn').textContent=st[cur].n;
 if(bpmEl)bpmEl.textContent=Math.round(60000/st[cur].b)+' BPM · STEREO';
 if(rdsTxt)rdsTxt.textContent=st[cur].rds;
 rb.style.setProperty('--spin',(st[cur].b*5.8)+'ms');
 if(pl){fmStatic();clearInterval(tm);tm=setInterval(tick,st[cur].b);tick()}}
if(volEl)volEl.oninput=function(){if(volPct)volPct.textContent=volEl.value+'%';if(masterG&&ctx)masterG.gain.setValueAtTime((volEl.value/100)*.38,ctx.currentTime)};
function tick(){var s=st[cur],stepIdx=sp++,n=s.s[stepIdx%s.s.length],t=ctx.currentTime;
 var o=ctx.createOscillator(),lp=ctx.createBiquadFilter(),g=ctx.createGain(),f=110*Math.pow(2,(n+(cur%2?3:0))/12);
 o.type=cur===2?'square':(cur===4?'sawtooth':'triangle');o.frequency.value=f*(stepIdx%4===0?2:1);
 lp.type='lowpass';lp.frequency.value=cur===4?2600:1800;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+s.b/620);
 o.connect(lp);lp.connect(g);g.connect(bassF);o.start(t);o.stop(t+s.b/570);
 if(stepIdx%2===0){var bo=ctx.createOscillator(),bg=ctx.createGain();bo.type='sine';bo.frequency.value=55*Math.pow(2,(s.s[0]+(cur%2?3:0))/12);
  bg.gain.setValueAtTime(.0001,t);bg.gain.exponentialRampToValueAtTime(.3,t+.015);bg.gain.exponentialRampToValueAtTime(.0001,t+s.b/500);
  bo.connect(bg);bg.connect(bassF);bo.start(t);bo.stop(t+s.b/480)}
 if(stepIdx%4===0){var ko=ctx.createOscillator(),kg=ctx.createGain();ko.type='sine';ko.frequency.setValueAtTime(125,t);ko.frequency.exponentialRampToValueAtTime(42,t+.09);
  kg.gain.setValueAtTime(.28,t);kg.gain.exponentialRampToValueAtTime(.0001,t+.1);ko.connect(kg);kg.connect(bassF);ko.start(t);ko.stop(t+.11)}
 else if(stepIdx%2===1){var hlen=Math.floor(ctx.sampleRate*.03),hbuf=ctx.createBuffer(1,hlen,ctx.sampleRate),hd=hbuf.getChannelData(0);
  for(var hi2=0;hi2<hlen;hi2++)hd[hi2]=Math.random()*2-1;
  var hs=ctx.createBufferSource(),hp=ctx.createBiquadFilter(),hg=ctx.createGain();hs.buffer=hbuf;hp.type='highpass';hp.frequency.value=6500;
  hg.gain.setValueAtTime(.06,t);hg.gain.exponentialRampToValueAtTime(.0001,t+.03);hs.connect(hp);hp.connect(hg);hg.connect(eqF);hs.start(t)}
 setBars(true,stepIdx);rb.classList.add('beat');setTimeout(function(){rb.classList.remove('beat')},105)}
function go(){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
 if(!masterG){masterG=ctx.createGain();masterG.gain.value=((volEl?volEl.value:75)/100)*.38;masterG.connect(ctx.destination);
  bassF=ctx.createBiquadFilter();eqF=ctx.createBiquadFilter();bassF.connect(eqF);eqF.connect(masterG);updateEqNodes()}}catch(e){return}
 rb.style.setProperty('--spin',(st[cur].b*5.8)+'ms');
 clearInterval(tm);clearInterval(secTm);tm=setInterval(tick,st[cur].b);
 secTm=setInterval(function(){secElap++;if(rTimer)rTimer.textContent=fmtTime(secElap)},1000);
 pl=true;rb.classList.add('on');pw.textContent='Stop';pw.setAttribute('aria-pressed','true');if(rimState)rimState.textContent='SPINNING';
 startEngineHum();tick()}
function stop(){clearInterval(tm);clearInterval(secTm);stopEngineHum();pl=false;rb.classList.remove('on','beat');setBars(false,0);pw.textContent='Play';pw.setAttribute('aria-pressed','false');if(rimState)rimState.textContent='IDLE'}
pw.onclick=function(){pl?stop():go()};
if(rimBtn)rimBtn.onclick=function(){pl?stop():go()};
if($('r-prev'))$('r-prev').onclick=function(){pick(cur-1)};
if($('r-next'))$('r-next').onclick=function(){pick(cur+1)};
if($('fx-bass'))$('fx-bass').onclick=function(){bassOn=!bassOn;this.setAttribute('aria-pressed',bassOn);updateEqNodes()};
if($('fx-eng'))$('fx-eng').onclick=function(){engOn=!engOn;this.setAttribute('aria-pressed',engOn);engOn?startEngineHum():stopEngineHum()};
if($('fx-eq'))$('fx-eq').onclick=function(){eqIdx=(eqIdx+1)%eqModes.length;this.textContent='EQ: '+eqModes[eqIdx];updateEqNodes()};
updateEqNodes();

/* ===== agent lab ===== */
var FL=[{n:'Thumbnail agent',s:[['Telegram','A topic arrives as a message','topic="G-Wagon V8 build" (12ms)'],['Orchestrator','Groq LLM plans the job and picks tools','plan: [web_search, prompt_gen] · 184ms'],['Research','Web search gathers sources','3 visual refs + trend hooks · 410ms'],['Prompt agent','Writes thumbnail prompts','3 high-contrast prompts ready · 225ms'],['Reply','Sends results back','delivered to Telegram chat · 38ms']]},
{n:'BugScout',s:[['Target URL','You point it at a web app','target="http://localhost:3000" · 9ms'],['Explorer','Playwright clicks through pages','crawled 14 routes, 42 interactive nodes · 640ms'],['Detector','A local Ollama model spots bugs','2 layout overflows + 1 console error · 390ms'],['Evidence','Screenshots and logs are saved','trace.zip + 3 PNGs archived · 95ms'],['Report','A bug report is written','report.md generated with repro steps · 44ms']]},
{n:'Credasys',s:[['Documents','Financial files are uploaded','balance_sheet_q4.pdf (4 pages) · 28ms'],['OCR','Text and tables are extracted','38 line items parsed cleanly · 310ms'],['LLM chain','LangChain analyses the figures','debt/equity=0.42, ICR=4.8x · 295ms'],['Assessment','Creditworthiness is scored','score=82/100 (Low Risk Tier A) · 64ms'],['Dashboard','Streamlit shows the result','audit view updated · 19ms']]}],fi=0,busy=false;
var nodes=$('nodes'),lg=$('log');
function showFlow(i){fi=i;nodes.innerHTML='';[].forEach.call($('ft').children,function(b,j){b.setAttribute('aria-pressed',j===i)});
 FL[i].s.forEach(function(x){var d=document.createElement('div');d.className='nd';d.innerHTML='<b></b><span></span>';d.children[0].textContent=x[0];d.children[1].textContent=x[1];
  d.onclick=function(){if(!busy)lg.textContent='[inspect · '+x[0].toLowerCase()+'] '+x[1]+'\n[sample output] '+(x[2]||'')};nodes.appendChild(d)});lg.textContent='Press Run workflow (or click any node to inspect).'}
FL.forEach(function(f,i){var b=document.createElement('button');b.textContent=f.n;b.onclick=function(){if(!busy)showFlow(i)};$('ft').appendChild(b)});showFlow(0);
$('run').onclick=function(){if(busy)return;busy=true;$('run').disabled=true;lg.textContent='';var n=nodes.children,k=0;
 (function step(){if(k>0)n[k-1].className='nd ok';if(k>=n.length){lg.textContent+='\n[done] workflow finished · 5/5 nodes passed';busy=false;$('run').disabled=false;return}
  var stp=FL[fi].s[k];n[k].className='nd on';lg.textContent+=(k?'\n':'')+'['+stp[0].toLowerCase()+'] '+stp[1]+' -> '+(stp[2]||'ok');k++;setTimeout(step,rm?200:850)})()};
/* terminal */
var tout=$('tout'),ti=$('ti'),hist=[],hi=-1;
function feat(){return P.filter(function(p){return p[5]}).map(function(p){return p[0]}).join(', ')}
function reply(q){q=q.toLowerCase().trim();
 if(q==='clear'){tout.innerHTML='';return 'Terminal cleared. Type help for commands.'}
 if(/^(help|\?)$/.test(q))return 'Topics: projects, agents, skills, internships, hackathon, cars, certif, edu, contact.\nCommands: ls, whoami, rev (9k RPM!), radio (toggle studio tunes), m1 / m2 (motion mode), clear.';
 if(q==='whoami')return 'sourav@rourkela ~ AI + Automation Developer (B.Tech CSE 2027, GIET University)';
 if(q==='ls')return 'sections/  work/  journey/  agents/  shelf/  radio/  contact/\nfeatured/  '+feat();
 if(q==='rev'){revExhaust();return '9,000 RPM! Shift lights maxed — listen to that V10.'}
 if(q==='radio'){var stBtn=$('rt').children[1];if(stBtn)stBtn.click();pl?stop():go();return pl?'Studio tunes ON ('+st[cur].f+' · '+st[cur].n+').':'Studio tunes OFF.'}
 if(q==='m1'){mode(true);return 'Switched to M1 (calm mode).'}
 if(q==='m2'){mode(false);return 'Switched to M2 (full throttle).'}
 if(/certif|course|badge|credential/.test(q))return 'Over 30 certificates. Highlights: Google IT Automation with Python (Professional Certificate), Google AI-ML and 1M1B AI internships, IBM SkillsBuild badges on AI, RAG and AI agents, a KodeKloud RAG course, five AWS DevOps courses and three NPTEL courses. Open the learning shelf to browse them.';
 if(/car|garage|lfa|bmw|wagon|mercedes|amg|drive/.test(q))return 'Cars are my second language. Dream car: Mercedes-AMG G 63. Favourite: Lexus LFA, a 9,000 rpm V10. Favourite colours: white with BMW M stripes. You will spot their design details all over this site: carbon-fibre texture, M-stripe shift lights, a ladder-frame timeline and diff-lock switches.';
 if(/agent|automat|n8n|workflow|bot|bugscout/.test(q))return 'Agent work so far: BugScout (autonomous web testing with Playwright and Ollama), Thumbnail-generator (multi-agent n8n workflow on Groq LLMs), OPTIMUS (voice desktop assistant) and Jarvis (Python automation). Try the workflows above.';
 if(/project|repo|built|build|work/.test(q))return 'I have 34 public repositories. Featured: '+feat()+'. The garage section lists 18, and each card opens its GitHub repo.';
 if(/skill|stack|tech|language|python/.test(q))return 'Core: Python, LangChain, RAG, LLM apps, n8n, Playwright, FastAPI, Streamlit. Also Bash, PHP, SQL (MySQL and PostgreSQL), Git and AWS CLI basics.';
 if(/intern|experience|job/.test(q))return 'Five internships: YHills web development (Mar to Apr 2024), Oasis Infobyte web development (Jun to Jul 2024), NSPCL summer internship in C&I (Jun 2025), 1M1B AI for Sustainability with IBM SkillsBuild (Dec 2025 to Jan 2026) and Google AI-ML via AICTE and EduSkills (Jan to Mar 2026).';
 if(/hackathon|credasys|yuvaan/.test(q))return 'Credasys: an AI credit-risk system built with Team Quattro for the National AI/ML Hackathon (IIT Hyderabad and Vivriti Capital, YUVAAN). LLMs and OCR read financial documents and assess creditworthiness.';
 if(/edu|college|study|degree|cgpa|univers/.test(q))return 'School: Class X 2020 to 2021, Class XI 2021 to 2022, Class XII 2022 to 2023. Then B.Tech in Computer Science and Engineering at GIET University, Gunupur, from 2023 (expected 2027).';
 if(/music|spotify|song/.test(q))return 'Scroll to the radio. Paste any Spotify playlist link or type "radio" here to play the built-in studio tunes.';
 if(/contact|email|hire|reach|mail|linkedin|github/.test(q))return 'Email lenkasourav09@gmail.com, or use the car key at the bottom of the page. LinkedIn: souravlenkaaa. GitHub: SouravLenka.';
 if(/who|about|intro|hello|hi\b/.test(q))return 'I am Sourav Lenka, a final-year CSE student in Rourkela who builds AI agents, RAG apps and automations, and who dreams about G-Wagons.';
 return 'I did not catch that. Try: help, projects, agents, skills, internships, hackathon, cars, rev, radio or contact.'}
function say2(t,cls){var d=document.createElement('div');if(cls)d.className=cls;tout.appendChild(d);var i=0;(function f(){d.textContent=t.slice(0,i);i+=rm?t.length:3;tout.scrollTop=tout.scrollHeight;if(i<=t.length+2)setTimeout(f,14)})()}
function ask(q){q=q.trim();if(!q)return;hist.unshift(q);hi=-1;say2('> '+q,'q');setTimeout(function(){say2(reply(q))},200);ti.value=''}
say2('Hi, I am the portfolio agent. Ask anything, or type "help" for commands.');
['projects','agents','skills','internships','cars','rev','help'].forEach(function(q){var b=document.createElement('button');b.textContent=q;b.onclick=function(){ask(q)};$('tq').appendChild(b)});
$('ts').onclick=function(){ask(ti.value)};ti.addEventListener('keydown',function(e){
 if(e.key==='Enter')ask(ti.value);
 else if(e.key==='ArrowUp'&&hist.length){e.preventDefault();hi=Math.min(hi+1,hist.length-1);ti.value=hist[hi]}
 else if(e.key==='ArrowDown'){e.preventDefault();hi=Math.max(hi-1,-1);ti.value=hi<0?'':hist[hi]}
});
/* Spotify CarPlay head unit */
var SP_PRESETS=[
 {label:'Sourav Mix 1',url:'https://open.spotify.com/playlist/1yUbNSLasc3yeXSNR20WrO?si=b081fdfd063d45a7'},
 {label:'Sourav Mix 2',url:'https://open.spotify.com/playlist/2t5xFNjz1aWZtjmWsUAffZ?si=08e6a19d852a4ab1'},
 {label:'Deep Focus',url:'https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ'},
 {label:'Night Drive',url:'https://open.spotify.com/playlist/3IljEa3IvyeogI4O9iCVjV'},
 {label:'Lofi Cruise',url:'https://open.spotify.com/playlist/1Y4xpvkWIYoSZWTaervG1q'}
];
var SP=SPOTIFY_URL,spDark=true,spCompactOn=false,spCurrent='',spHist=[];
try{SP=localStorage.getItem('sl_spotify')||SPOTIFY_URL;spHist=JSON.parse(localStorage.getItem('sl_sp_hist')||'[]')}catch(e){}
var spPreEl=$('sp-pre'),spLed=$('sp-led'),spExt=$('sp-ext'),spHistEl=$('sp-hist'),spCompact=$('sp-compact'),spTheme=$('sp-theme');
function toEmbed(u){
 u=(u||'').trim();
 var m=u.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|track|artist|show|episode)\/([A-Za-z0-9]+)/);
 if(!m)m=u.match(/^spotify:(playlist|album|track|artist|show|episode):([A-Za-z0-9]+)$/);
 if(!m)return null;
 var type=m[1],id=m[2],defH=(type==='track'||type==='episode')?152:352;
 return{type:type,id:id,web:'https://open.spotify.com/'+type+'/'+id,src:'https://open.spotify.com/embed/'+type+'/'+id+'?utm_source=generator'+(spDark?'&theme=0':''),h:spCompactOn?152:defH}
}
function renderSpStandby(msg){
 $('spf').innerHTML='<div class="sp-standby"><strong>CarPlay Ready</strong><span>Pick a Drive Mix above or paste any Spotify playlist, album, track, or URI.</span></div>';
 $('spm').textContent=msg||'Waiting for Spotify link.';
 if(spLed)spLed.classList.remove('live');if(spExt)spExt.classList.add('hid')
}
function renderSpHist(){if(!spHistEl)return;spHistEl.innerHTML='';
 spHist.forEach(function(item){var b=document.createElement('button');b.type='button';b.textContent=item.tag;b.title=item.url;b.onclick=function(){$('spi').value=item.url;loadSp(item.url)};spHistEl.appendChild(b)})}
function syncPresetBtns(u){if(!spPreEl)return;var curId=(toEmbed(u)||{}).id||'';[].forEach.call(spPreEl.children,function(b,idx){var pid=SP_PRESETS[idx]?(toEmbed(SP_PRESETS[idx].url)||{}).id:'';b.setAttribute('aria-pressed',curId&&pid===curId?'true':'false')})}
function loadSp(u){
 var e=toEmbed(u),m=$('spm'),f=$('spf');
 if(!e){spCurrent='';syncPresetBtns('');renderSpStandby(u?'That does not look like a Spotify link or URI. Try Share → Copy link.':'CarPlay standby. Pick a Drive Mix or paste a Spotify link.');return}
 spCurrent=u;syncPresetBtns(u);
 f.innerHTML='<iframe title="Spotify player" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';
 var i=f.firstChild;i.height=e.h;i.src=e.src;
 if(spLed)spLed.classList.add('live');
 if(spExt){spExt.href=e.web;spExt.classList.remove('hid')}
 m.textContent='Connected ('+e.type.toUpperCase()+'). Sign in inside Spotify to stream full tracks; otherwise 30s previews play.';
 try{localStorage.setItem('sl_spotify',u);
  var isPreset=SP_PRESETS.some(function(p){var pe=toEmbed(p.url);return pe&&pe.id===e.id});
  if(!isPreset){var tag=e.type+' · '+e.id.slice(0,6);spHist=[{tag:tag,url:u}].concat(spHist.filter(function(x){return x.url!==u})).slice(0,3);
   localStorage.setItem('sl_sp_hist',JSON.stringify(spHist));renderSpHist()}}catch(x){}
}
SP_PRESETS.forEach(function(p){var b=document.createElement('button');b.type='button';b.textContent=p.label;b.setAttribute('aria-pressed','false');
 b.onclick=function(){$('spi').value=p.url;loadSp(p.url)};if(spPreEl)spPreEl.appendChild(b)});
if(spCompact)spCompact.onclick=function(){spCompactOn=!spCompactOn;spCompact.setAttribute('aria-pressed',spCompactOn);if(spCurrent)loadSp(spCurrent)};
if(spTheme)spTheme.onclick=function(){spDark=!spDark;spTheme.setAttribute('aria-pressed',spDark);spTheme.textContent=spDark?'Dark theme':'Light theme';if(spCurrent)loadSp(spCurrent)};
if($('sp-clr'))$('sp-clr').onclick=function(){$('spi').value='';try{localStorage.removeItem('sl_spotify')}catch(e){}loadSp('')};
$('spl').onclick=function(){loadSp($('spi').value.trim())};$('spi').addEventListener('keydown',function(e){if(e.key==='Enter')loadSp($('spi').value.trim())});
renderSpHist();
if(SP){$('spi').value=SP}loadSp(SP);
[['Spotify','sp'],['Studio tunes','st']].forEach(function(t,i){var b=document.createElement('button');b.textContent=t[0];b.setAttribute('aria-pressed',i===0);b.onclick=function(){[].forEach.call($('rt').children,function(x){x.setAttribute('aria-pressed',x===b)});$('sp').classList.toggle('hid',t[1]!=='sp');$('rbox').classList.toggle('hid',t[1]==='sp');$('stnote').classList.toggle('hid',t[1]==='sp');if(t[1]==='sp'&&pl)stop()};$('rt').appendChild(b)});
$('rt').className='rt fl';
/* M1 / M2 modes + speed lines */
var m1=$('m1'),m2=$('m2');function mode(c){document.body.classList.toggle('calm',c);m1.setAttribute('aria-pressed',c);m2.setAttribute('aria-pressed',!c);try{localStorage.setItem('sl_mode',c?'1':'2')}catch(e){}}
m1.onclick=function(){mode(true)};m2.onclick=function(){mode(false)};var sm=null;try{sm=localStorage.getItem('sl_mode')}catch(e){}mode(rm||sm==='1');
var ly=scrollY,sv2=0,spd=$('speed');(function sl(){var y=scrollY;sv2=Math.max(sv2*.9,Math.abs(y-ly));ly=y;spd.style.opacity=Math.min(sv2/70,1)*.55;requestAnimationFrame(sl)})();
/* wire scroll */
var tk=0;function onS(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;tear();roll()})}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',function(){build();tear()});build();tear();
})();
