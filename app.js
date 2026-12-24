/* QuizArena — online quiz & trivia platform.
   Accounts, scores, streaks, badges and custom quizzes stay in this browser (localStorage).
   Passwords are kept only as a salted SHA-256 hash, never in plain text and never sent anywhere. */
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('qa_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('qa_'+k,JSON.stringify(v))}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bdt=n=>'৳'+Number(n).toLocaleString('en-IN');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------------- categories & question bank ----------------
   Each question: [question, [options], correctIndex, explanation] */
const CATEGORIES=[
{id:'science',name:'Science',ico:'🔬',color:'#00b8a9',img:'images/science.jpg',blurb:'Physics, chemistry, biology and the natural world'},
{id:'history',name:'History',ico:'🏛️',color:'#b45309',img:'images/history.jpg',blurb:'Empires, revolutions and turning points'},
{id:'geography',name:'Geography',ico:'🌍',color:'#0284c7',img:'images/geography.jpg',blurb:'Capitals, rivers, mountains and maps'},
{id:'sports',name:'Sports',ico:'🏆',color:'#16a34a',img:'images/sports.jpg',blurb:'Cricket, football, Olympics and records'},
{id:'movies',name:'Movies & Music',ico:'🎬',color:'#db2777',img:'images/movies.jpg',blurb:'Cinema, songs and screen legends'},
{id:'literature',name:'Literature',ico:'📚',color:'#7c3aed',img:'images/books.jpg',blurb:'Books, poets and timeless stories'},
{id:'bangladesh',name:'Bangladesh',ico:'🇧🇩',color:'#059669',img:'images/bangladesh.jpg',blurb:'Our rivers, heroes, language and heritage'},
{id:'technology',name:'Technology',ico:'💻',color:'#4b3bff',img:'images/tech.jpg',blurb:'Computers, internet and inventions'}];
const catById=id=>CATEGORIES.find(c=>c.id===id);
const QUESTIONS={
science:[
['What is the chemical symbol for gold?',['Ag','Au','Gd','Go'],1,'Au comes from "aurum", the Latin word for gold.'],
['Which planet is known as the Red Planet?',['Venus','Jupiter','Mars','Mercury'],2,'Iron oxide dust gives Mars its rusty red colour.'],
['What gas do plants absorb from the air for photosynthesis?',['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'],2,'Plants take in CO₂ and release oxygen as a by-product.'],
['How many bones are in the adult human body?',['186','206','226','256'],1,'Adults have 206 bones; babies are born with about 300.'],
['What is H₂O commonly known as?',['Salt','Water','Oxygen','Hydrogen peroxide'],1,'Two hydrogen atoms bonded to one oxygen atom make water.'],
['Which organ pumps blood around the human body?',['Liver','Brain','Heart','Lung'],2,'The heart beats about 100,000 times a day.'],
['What force keeps us on the ground?',['Magnetism','Friction','Gravity','Inertia'],2,'Gravity pulls objects toward the centre of the Earth.'],
['Which is the largest mammal in the world?',['African elephant','Blue whale','Giraffe','Polar bear'],1,'A blue whale can grow longer than 30 metres.'],
['At what temperature does water boil at sea level?',['90°C','95°C','100°C','110°C'],2,'Water boils at 100°C (212°F) at standard pressure.'],
['Which part of the cell contains DNA?',['Ribosome','Nucleus','Cytoplasm','Membrane'],1,'The nucleus is the control centre holding genetic material.']],
history:[
['In which year did World War II end?',['1943','1944','1945','1947'],2,'WWII ended in 1945 with the surrender of Germany and Japan.'],
['Who was the first President of the United States?',['Abraham Lincoln','George Washington','Thomas Jefferson','John Adams'],1,'Washington served from 1789 to 1797.'],
['The ancient Olympic Games were held in which country?',['Italy','Egypt','Greece','Turkey'],2,'They began in Olympia, Greece, in 776 BC.'],
['Which empire built the Colosseum?',['Greek','Roman','Ottoman','Persian'],1,'The Roman Colosseum opened in 80 AD.'],
['Who painted the Mona Lisa?',['Van Gogh','Picasso','Leonardo da Vinci','Rembrandt'],2,'Da Vinci painted it in the early 1500s.'],
['The Berlin Wall fell in which year?',['1985','1987','1989','1991'],2,'It fell on 9 November 1989.'],
['Which ship famously sank in 1912?',['Lusitania','Titanic','Queen Mary','Britannic'],1,'The Titanic sank on its maiden voyage in April 1912.'],
['Who was known as the "Iron Lady"?',['Indira Gandhi','Margaret Thatcher','Angela Merkel','Golda Meir'],1,'Thatcher was Britain\'s prime minister from 1979 to 1990.'],
['The printing press was developed by whom?',['Isaac Newton','Johannes Gutenberg','Galileo','Leonardo da Vinci'],1,'Gutenberg\'s movable-type press appeared around 1440.'],
['Which country first granted women the right to vote?',['USA','UK','New Zealand','France'],2,'New Zealand led the world in 1893.']],
geography:[
['What is the capital of Australia?',['Sydney','Melbourne','Canberra','Perth'],2,'Canberra was purpose-built as the capital.'],
['Which is the longest river in the world?',['Amazon','Nile','Yangtze','Mississippi'],1,'The Nile stretches about 6,650 km.'],
['Mount Everest sits on the border of Nepal and which other region?',['India','Bhutan','Tibet (China)','Pakistan'],2,'Everest straddles Nepal and the Tibet Autonomous Region.'],
['Which is the largest desert on Earth?',['Sahara','Gobi','Antarctic desert','Arabian'],2,'Antarctica is the largest desert — deserts are defined by low rainfall.'],
['The Strait of Gibraltar separates Spain from which country?',['Algeria','Morocco','Tunisia','Portugal'],1,'Only about 14 km of water separates Spain and Morocco.'],
['Which country has the most natural lakes?',['Russia','USA','Canada','Finland'],2,'Canada holds an estimated 62% of the world\'s lakes.'],
['What is the smallest country in the world?',['Monaco','Vatican City','Malta','Liechtenstein'],1,'Vatican City covers just 0.49 km².'],
['Which ocean is the largest?',['Atlantic','Indian','Arctic','Pacific'],3,'The Pacific covers about a third of Earth\'s surface.'],
['The Danube river flows through which capital city?',['Prague','Vienna','Warsaw','Berlin'],1,'The Danube passes through Vienna, Budapest, Bratislava and Belgrade.'],
['Which African country was formerly known as Abyssinia?',['Sudan','Ethiopia','Eritrea','Somalia'],1,'Ethiopia was long known to outsiders as Abyssinia.']],
sports:[
['How many players does a football (soccer) team field at once?',['9','10','11','12'],2,'Eleven players, including the goalkeeper.'],
['In cricket, how many balls are in a standard over?',['4','5','6','8'],2,'Six legal deliveries make an over.'],
['Which country has won the most FIFA World Cups?',['Germany','Argentina','Brazil','Italy'],2,'Brazil has lifted the trophy five times.'],
['The Olympic rings represent how many continents?',['4','5','6','7'],1,'Five interlocked rings for the inhabited continents.'],
['In which sport would you perform a slam dunk?',['Volleyball','Basketball','Tennis','Badminton'],1,'A slam dunk is a basketball shot from above the rim.'],
['How long is a marathon, approximately?',['26 km','32 km','42 km','50 km'],2,'A marathon is 42.195 km.'],
['Which tennis tournament is played on grass?',['French Open','US Open','Wimbledon','Australian Open'],2,'Wimbledon is the oldest and only grass-court Grand Slam.'],
['Bangladesh won its first ICC trophy in which format?',['ODI World Cup','Under-19 World Cup','T20 World Cup','Champions Trophy'],1,'Bangladesh won the ICC U19 World Cup in 2020.'],
['In golf, one stroke under par on a hole is called a…',['Bogey','Birdie','Eagle','Albatross'],1,'A birdie is one under par; an eagle is two under.'],
['Which boxer was known as "The Greatest"?',['Mike Tyson','Muhammad Ali','Joe Frazier','George Foreman'],1,'Ali coined the phrase "float like a butterfly, sting like a bee".']],
movies:[
['Who directed the film "Pather Panchali"?',['Ritwik Ghatak','Satyajit Ray','Mrinal Sen','Tapan Sinha'],1,'Satyajit Ray\'s 1955 debut is a landmark of world cinema.'],
['Which film features the song "My Heart Will Go On"?',['Avatar','Titanic','Frozen','Inception'],1,'Céline Dion sang the theme for Titanic (1997).'],
['How many strings does a standard guitar have?',['4','5','6','7'],2,'A standard guitar has six strings.'],
['Which instrument has 88 keys?',['Organ','Piano','Harmonium','Accordion'],1,'A full piano keyboard has 52 white and 36 black keys.'],
['The Academy Awards are better known as the…',['Emmys','Grammys','Oscars','Tonys'],2,'The Oscars honour achievements in film.'],
['Who composed the national anthem of Bangladesh?',['Kazi Nazrul Islam','Rabindranath Tagore','Lalon Shah','Dwijendralal Ray'],1,'"Amar Shonar Bangla" was written by Rabindranath Tagore.'],
['Which movie series features a boy wizard at Hogwarts?',['Narnia','Harry Potter','Percy Jackson','The Hobbit'],1,'J.K. Rowling\'s Harry Potter series spans eight films.'],
['A group of four musicians is called a…',['Trio','Quartet','Quintet','Duet'],1,'Four performers make a quartet.'],
['Which Bangladeshi film won the National Film Award for Best Film in 2022?',['Hawa','Poran','Damai','Operation Sundarbans'],0,'Hawa (2022) was a major critical and commercial success.'],
['The famous "Baul" music tradition comes from which region?',['Punjab','Bengal','Rajasthan','Kerala'],1,'Baul minstrels are rooted in Bengal\'s folk tradition.']],
literature:[
['Who wrote "Gitanjali"?',['Kazi Nazrul Islam','Rabindranath Tagore','Jasimuddin','Sukanta'],1,'Tagore won the Nobel Prize in Literature in 1913 for Gitanjali.'],
['"Hamlet" is a tragedy by which playwright?',['Charles Dickens','William Shakespeare','Jane Austen','Mark Twain'],1,'Shakespeare wrote Hamlet around 1600.'],
['Who is the author of "Devdas"?',['Bankim Chandra','Sarat Chandra Chattopadhyay','Bibhutibhushan','Manik Bandopadhyay'],1,'Sarat Chandra\'s Devdas has been filmed many times.'],
['A poem of 14 lines is called a…',['Haiku','Sonnet','Ballad','Ode'],1,'A sonnet traditionally has 14 lines.'],
['Who wrote "Pride and Prejudice"?',['Charlotte Brontë','Jane Austen','Emily Dickinson','Virginia Woolf'],1,'Jane Austen published it in 1813.'],
['"Feluda" is a detective created by whom?',['Satyajit Ray','Sunil Gangopadhyay','Shirshendu Mukhopadhyay','Narayan Gangopadhyay'],0,'Satyajit Ray created the beloved detective Feluda.'],
['Which epic tells the story of Rama and Sita?',['Mahabharata','Ramayana','Iliad','Odyssey'],1,'The Ramayana is attributed to the sage Valmiki.'],
['Who wrote "The Adventures of Tom Sawyer"?',['Herman Melville','Mark Twain','Ernest Hemingway','F. Scott Fitzgerald'],1,'Mark Twain published it in 1876.'],
['Kazi Nazrul Islam is known as the…',['Bidrohi Kobi (Rebel Poet)','Palli Kobi','Kobiguru','Charan Kobi'],0,'His poem "Bidrohi" earned him the title Rebel Poet.'],
['A haiku traditionally has how many syllables in total?',['12','14','17','21'],2,'Haiku follow a 5-7-5 syllable pattern.']],
bangladesh:[
['In which year did Bangladesh gain independence?',['1947','1952','1971','1975'],2,'Victory Day is celebrated on 16 December 1971.'],
['What is the national flower of Bangladesh?',['Rose','Shapla (water lily)','Lotus','Marigold'],1,'The white shapla is the national flower.'],
['Which river is known as the "Sorrow of Bengal"?',['Padma','Jamuna','Damodar','Meghna'],2,'The Damodar earned the name for its devastating floods.'],
['Language Movement Day (Ekushey February) is observed on…',['21 February','26 March','16 December','14 April'],0,'21 February honours the martyrs of 1952.'],
['What is the largest mangrove forest in the world, partly in Bangladesh?',['Sundarbans','Amazon','Congo Basin','Daintree'],0,'The Sundarbans is home to the Royal Bengal tiger.'],
['Who was the first President of Bangladesh?',['Ziaur Rahman','Sheikh Mujibur Rahman','Abu Sayeed Chowdhury','Mohammad Mohammadullah'],1,'Bangabandhu Sheikh Mujibur Rahman was the first president.'],
['The Padma Bridge connects which two districts directly?',['Dhaka–Barishal','Munshiganj–Shariatpur','Narayanganj–Chandpur','Tangail–Sirajganj'],1,'The 6.15 km bridge links Munshiganj and Shariatpur.'],
['Which district is famous for the Cox\'s Bazar sea beach?',['Chattogram','Cox\'s Bazar','Teknaf','Bandarban'],1,'Cox\'s Bazar hosts one of the world\'s longest natural sea beaches.'],
['What is the national fruit of Bangladesh?',['Mango','Jackfruit','Banana','Litchi'],1,'Jackfruit (kathal) is the national fruit.'],
['Bangla New Year (Pohela Boishakh) falls on…',['14 April','1 January','21 February','16 December'],0,'Pohela Boishakh is celebrated on 14 April.']],
technology:[
['What does "WWW" stand for?',['World Wide Web','Web World Wide','Wide World Web','World Web Window'],0,'Tim Berners-Lee invented the World Wide Web in 1989.'],
['Which company created the Android operating system originally?',['Google','Android Inc.','Samsung','Microsoft'],1,'Google acquired Android Inc. in 2005.'],
['How many bits are in one byte?',['4','8','16','32'],1,'One byte equals eight bits.'],
['What does CPU stand for?',['Central Processing Unit','Computer Personal Unit','Central Program Utility','Core Processing Utility'],0,'The CPU is the brain of the computer.'],
['Which language is primarily used to style web pages?',['HTML','Python','CSS','SQL'],2,'CSS controls layout, colour and fonts.'],
['Who co-founded Apple with Steve Jobs?',['Bill Gates','Steve Wozniak','Elon Musk','Jeff Bezos'],1,'Jobs, Wozniak and Ronald Wayne founded Apple in 1976.'],
['What year was the first iPhone released?',['2005','2007','2009','2010'],1,'The original iPhone launched in June 2007.'],
['Which protocol secures websites with encryption?',['FTP','SMTP','HTTPS','DHCP'],2,'HTTPS encrypts data between browser and server.'],
['In computing, what does "AI" stand for?',['Automated Internet','Artificial Intelligence','Advanced Interface','Analog Input'],1,'AI systems learn patterns from data.'],
['Which storage device has no moving parts?',['HDD','SSD','CD-ROM','Floppy disk'],1,'Solid-state drives use flash memory instead of spinning disks.']]};
const QUIZZES=[
{id:'q-science-sprint',title:'Science Sprint',cat:'science',level:'Easy',plays:48210,rating:4.8,secs:20,desc:'Ten fast questions on planets, the body and everyday science. Perfect warm-up round.'},
{id:'q-brain-lab',title:'Brain Lab Challenge',cat:'science',level:'Hard',plays:21940,rating:4.7,secs:25,desc:'For serious science minds — cells, chemistry and cosmic facts under pressure.'},
{id:'q-history-heroes',title:'History Heroes',cat:'history',level:'Medium',plays:35680,rating:4.8,secs:20,desc:'From ancient Olympia to the fall of the Berlin Wall in ten questions.'},
{id:'q-time-traveller',title:'Time Traveller',cat:'history',level:'Hard',plays:15230,rating:4.6,secs:25,desc:'Empires, inventions and turning points that shaped the modern world.'},
{id:'q-map-master',title:'Map Master',cat:'geography',level:'Medium',plays:41050,rating:4.9,secs:20,desc:'Capitals, rivers and record-breaking places. Can you score a perfect 10?'},
{id:'q-globe-trotter',title:'Globe Trotter',cat:'geography',level:'Easy',plays:29870,rating:4.7,secs:20,desc:'A friendly tour of the planet — oceans, deserts and tiny countries.'},
{id:'q-stadium-stars',title:'Stadium Stars',cat:'sports',level:'Easy',plays:53420,rating:4.8,secs:15,desc:'Cricket, football and Olympic glory. Fast fingers win this one.'},
{id:'q-record-breakers',title:'Record Breakers',cat:'sports',level:'Hard',plays:18760,rating:4.6,secs:20,desc:'Marathons, Grand Slams and legendary champions — experts only.'},
{id:'q-screen-legends',title:'Screen Legends',cat:'movies',level:'Medium',plays:38910,rating:4.8,secs:20,desc:'Cinema classics, beloved songs and instruments from around the world.'},
{id:'q-cinema-club',title:'Cinema Club Quiz',cat:'movies',level:'Easy',plays:26440,rating:4.7,secs:20,desc:'Movie nights and music trivia for the whole family.'},
{id:'q-bookworm',title:'Bookworm Battle',cat:'literature',level:'Medium',plays:22780,rating:4.9,secs:25,desc:'Tagore to Shakespeare — how well do you know the great books?'},
{id:'q-poets-corner',title:"Poets' Corner",cat:'literature',level:'Hard',plays:12450,rating:4.7,secs:25,desc:'Sonnets, haiku and rebel poets. A treat for literature lovers.'},
{id:'q-sonar-bangla',title:'Sonar Bangla',cat:'bangladesh',level:'Easy',plays:61230,rating:5.0,secs:20,desc:'Our rivers, heroes and heritage — the most-loved quiz in the arena.'},
{id:'q-bangladesh-expert',title:'Bangladesh Expert',cat:'bangladesh',level:'Hard',plays:19840,rating:4.8,secs:25,desc:'Deep cuts on history, geography and culture of Bangladesh.'},
{id:'q-tech-titan',title:'Tech Titan',cat:'technology',level:'Medium',plays:44560,rating:4.8,secs:20,desc:'From the first iPhone to AI — test your digital IQ.'},
{id:'q-code-breaker',title:'Code Breaker',cat:'technology',level:'Hard',plays:16920,rating:4.6,secs:25,desc:'Bits, bytes and browser secrets for true tech heads.'},
{id:'q-mixed-mega',title:'Mixed Mega Quiz',cat:'science',level:'Medium',plays:72100,rating:4.9,secs:20,mixed:true,desc:'A little of everything — science, sport, cinema and Bangladesh in one mega round.'},
{id:'q-weekend-warrior',title:'Weekend Warrior',cat:'sports',level:'Medium',plays:31240,rating:4.7,secs:15,mixed:true,desc:'The Saturday special: ten mixed questions, fifteen seconds each, no mercy.'}];
const quizById=id=>QUIZZES.find(q=>q.id===id);
const PLAYERS=[
{name:'Ariful Islam',city:'Dhaka',xp:28450,streak:42},{name:'Nusrat Jahan',city:'Chattogram',xp:27120,streak:38},
{name:'Tanvir Ahmed',city:'Khulna',xp:25980,streak:31},{name:'Farhana Rahman',city:'Sylhet',xp:24310,streak:29},
{name:'Rakibul Hasan',city:'Rajshahi',xp:22840,streak:26},{name:'Sharmin Akter',city:'Barishal',xp:21560,streak:24},
{name:'Imran Chowdhury',city:'Cumilla',xp:20190,streak:21},{name:'Priya Das',city:'Dhaka',xp:19420,streak:19},
{name:'Mahmudul Karim',city:'Mymensingh',xp:17850,streak:17},{name:'Ayesha Siddiqua',city:'Narail',xp:16930,streak:15},
{name:'Sakib Rahman',city:'Rangpur',xp:15480,streak:13},{name:'Mehedi Hasan',city:'Gazipur',xp:14210,streak:11}];
const BADGES=[
{id:'first',ico:'🎯',name:'First Steps',desc:'Finish your first quiz'},
{id:'perfect',ico:'💯',name:'Perfect 10',desc:'Answer every question correctly'},
{id:'streak5',ico:'🔥',name:'On Fire',desc:'Reach a 5-answer streak in one quiz'},
{id:'speed',ico:'⚡',name:'Lightning',desc:'Score 1,500+ points in one quiz'},
{id:'explorer',ico:'🧭',name:'Explorer',desc:'Play quizzes in 4 different categories'},
{id:'creator',ico:'✏️',name:'Quiz Creator',desc:'Publish your own quiz'},
{id:'daily',ico:'📅',name:'Daily Player',desc:'Complete a Daily Challenge'},
{id:'champion',ico:'👑',name:'Arena Champion',desc:'Earn 5,000 total XP'}];
const PLANS=[
{name:'Free Player',monthly:0,yearly:0,blurb:'Play every day, forever free.',features:['All 18 arena quizzes','Daily Challenge & streaks','Leaderboard & badges','Create up to 2 custom quizzes']},
{name:'Arena Pro',monthly:149,yearly:1490,pop:true,blurb:'For players who want every edge.',features:['Everything in Free Player','Unlimited custom quizzes','Detailed answer analytics','Exclusive Pro tournaments','Ad-free arena & priority support']},
{name:'Classroom',monthly:499,yearly:4990,blurb:'For teachers, clubs and teams.',features:['Everything in Arena Pro','Up to 40 student seats','Assign quizzes & track results','Printable score reports','Team leaderboards']}];
const PROMOS={ARENA20:{off:.20,label:'20% off'},STUDENT10:{off:.10,label:'10% off'},BOISHAKH:{off:.25,label:'25% off'}};

/* ---------------- shared chrome ---------------- */
function toast(msg,err){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=msg;t.className='show'+(err?' err':'');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3800)}
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+':'+pw);if(window.crypto&&crypto.subtle){const buf=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}let h=0;for(const c of salt+pw)h=(h*31+c.charCodeAt(0))>>>0;return 'h'+h}
const currentUser=()=>store.get('session',null);
function requireUser(){if(currentUser())return true;toast('Please log in first — it takes 30 seconds.',true);setTimeout(()=>location.href='login.html',800);return false}
function favs(){return store.get('favs',[])}
function toggleFav(id,btn){let f=favs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set('favs',f);if(btn){btn.classList.toggle('on',!on);btn.textContent=!on?'♥':'♡'}toast(on?'Removed from favourites.':'Saved to favourites ♥')}
function profile(){return store.get('profile',{xp:0,played:0,correct:0,answered:0,bestStreak:0,cats:[],badges:[],dailyDone:'',lastDay:'',dayStreak:0})}
function saveProfile(p){store.set('profile',p)}
function awardBadges(p,ctx){const got=[];const give=id=>{if(!p.badges.includes(id)){p.badges.push(id);got.push(BADGES.find(b=>b.id===id))}};
 if(p.played>=1)give('first');if(ctx.perfect)give('perfect');if(ctx.bestStreak>=5)give('streak5');
 if(ctx.score>=1500)give('speed');if(p.cats.length>=4)give('explorer');if(ctx.daily)give('daily');if(p.xp>=5000)give('champion');
 return got}
function initChrome(){
  if(store.get('theme','light')==='dark')document.body.classList.add('dark');
  const page=document.body.dataset.page||'';
  $$('nav.links a').forEach(a=>{if(a.dataset.nav===page)a.classList.add('active')});
  const burger=$('#burger');if(burger)burger.onclick=()=>$('nav.links').classList.toggle('open');
  const theme=$('#themeBtn');
  if(theme){theme.textContent=document.body.classList.contains('dark')?'☀️':'🌙';theme.onclick=()=>{const d=document.body.classList.toggle('dark');store.set('theme',d?'dark':'light');theme.textContent=d?'☀️':'🌙';toast(d?'Dark theme on 🌙':'Light theme on ☀️')}}
  const auth=$('#authArea'),u=currentUser();
  if(auth){auth.innerHTML=u?`<a class="btn small ghost" href="dashboard.html">👋 ${esc(u.name.split(' ')[0])}</a><button class="btn small" id="logoutBtn">Log out</button>`:`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="signup.html">Create account</a>`;
    const lo=$('#logoutBtn');if(lo)lo.onclick=()=>{store.set('session',null);toast('Logged out. See you in the arena!');setTimeout(()=>location.href='index.html',600)}}
  $$('.faq-q').forEach(q=>q.onclick=()=>q.parentElement.classList.toggle('open'));
  const nl=$('#newsletterForm');if(nl)nl.onsubmit=e=>{e.preventDefault();const em=nl.email.value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return toast('Please enter a valid email address.',true);const list=store.get('newsletter',[]);if(!list.includes(em))list.push(em);store.set('newsletter',list);nl.reset();toast('Subscribed! A fresh quiz lands in your inbox every Friday.')};
}
function quizCard(q){
  const c=catById(q.cat),f=favs().includes(q.id);
  const best=store.get('best',{})[q.id];
  return `<article class="card">
    <div class="thumb"><img src="${c.img}" alt="${esc(q.title)} — ${esc(c.name)} quiz"><span class="chip ${q.level==='Hard'?'coral':q.level==='Medium'?'indigo':''}">${q.level}</span></div>
    <div class="body">
      <div class="eyebrow">${c.ico} ${q.mixed?'Mixed':esc(c.name)} · 10 questions · ${q.secs}s each</div>
      <h3 style="margin:0">${esc(q.title)}</h3>
      <p class="meta" style="margin:0">${esc(q.desc)}</p>
      <div class="meta">⭐ ${q.rating.toFixed(1)} · ${q.plays.toLocaleString()} plays${best?` · Your best: <b>${best.toLocaleString()} pts</b>`:''}</div>
      <div class="actions">
        <a class="btn small lime" href="play.html?quiz=${q.id}">▶ Play now</a>
        <button class="fav-btn ${f?'on':''}" data-fav="${q.id}" title="Save to favourites">${f?'♥':'♡'}</button>
      </div>
    </div></article>`;
}
function bindFavs(scope=document){$$('[data-fav]',scope).forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav,b))}
function dailyQuiz(){const d=new Date();const seed=d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();return QUIZZES[seed%QUIZZES.length]}

/* ---------------- home ---------------- */
function initHome(){
  const dq=dailyQuiz(),dc=catById(dq.cat);
  $('#dailyBox').innerHTML=`<div><div class="eyebrow" style="color:var(--lime)">📅 Daily Challenge · ${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</div>
    <h2 style="color:#fff">${esc(dq.title)}</h2><p style="opacity:.92">${esc(dq.desc)} Finish it to keep your day streak alive and earn the Daily Player badge.</p>
    <p>Next challenge in <span class="countdown" id="dailyCount">--:--:--</span></p>
    <a class="btn lime" href="play.html?quiz=${dq.id}&daily=1">▶ Play today's challenge</a></div>
    <img src="${dc.img}" alt="${esc(dq.title)} daily challenge">`;
  const tick=()=>{const now=new Date(),end=new Date(now);end.setHours(24,0,0,0);let s=Math.floor((end-now)/1000);
    const el=$('#dailyCount');if(el)el.textContent=[s/3600,s/60%60,s%60].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':')};
  tick();setInterval(tick,1000);
  $('#catGrid').innerHTML=CATEGORIES.map(c=>`<button class="cat-tile" style="background:${c.color}" data-cat="${c.id}"><span class="ico">${c.ico}</span><b>${esc(c.name)}</b><span>${esc(c.blurb)}</span><span>${QUIZZES.filter(q=>q.cat===c.id).length} quizzes · 10 questions each</span></button>`).join('');
  $$('#catGrid .cat-tile').forEach(t=>t.onclick=()=>location.href='quizzes.html?cat='+t.dataset.cat);
  const featured=[...QUIZZES].sort((a,b)=>b.plays-a.plays).slice(0,6);
  $('#featuredGrid').innerHTML=featured.map(quizCard).join('');bindFavs();
  $('#leaderPreview').innerHTML=PLAYERS.slice(0,5).map((p,i)=>`<tr><td>${['🥇','🥈','🥉','4','5'][i]}</td><td><b>${esc(p.name)}</b><br><span class="meta">${esc(p.city)}</span></td><td>🔥 ${p.streak} days</td><td><b>${p.xp.toLocaleString()} XP</b></td></tr>`).join('');
  const p=profile();
  if(p.played)$('#myStats').innerHTML=`<div class="kpi-grid">
    <div class="kpi"><b>${p.xp.toLocaleString()}</b><span>Your total XP</span></div>
    <div class="kpi"><b>${p.played}</b><span>Quizzes finished</span></div>
    <div class="kpi"><b>${p.answered?Math.round(p.correct/p.answered*100):0}%</b><span>Answer accuracy</span></div>
    <div class="kpi"><b>🔥 ${p.dayStreak}</b><span>Day streak</span></div></div>`;
  else $('#myStats').innerHTML=`<p class="meta" style="text-align:center">New here? Your XP, streaks and badges will appear here after your first quiz. <a href="quizzes.html" style="color:var(--indigo);font-weight:800">Pick a quiz →</a></p>`;
}

/* ---------------- catalogue ---------------- */
function initQuizzes(){
  const params=new URLSearchParams(location.search);
  const catSel=$('#catFilter'),lvlSel=$('#levelFilter'),sortSel=$('#sortSel'),search=$('#searchBox');
  catSel.innerHTML='<option value="">All categories</option>'+CATEGORIES.map(c=>`<option value="${c.id}">${c.ico} ${esc(c.name)}</option>`).join('');
  if(params.get('cat'))catSel.value=params.get('cat');
  function render(){
    let list=QUIZZES.filter(q=>(!catSel.value||q.cat===catSel.value)&&(!lvlSel.value||q.level===lvlSel.value));
    const term=search.value.trim().toLowerCase();
    if(term)list=list.filter(q=>(q.title+' '+q.desc+' '+catById(q.cat).name).toLowerCase().includes(term));
    if($('#favOnly').checked)list=list.filter(q=>favs().includes(q.id));
    const s=sortSel.value;
    list.sort((a,b)=>s==='rating'?b.rating-a.rating:s==='title'?a.title.localeCompare(b.title):s==='level'?a.level.localeCompare(b.level):b.plays-a.plays);
    $('#quizGrid').innerHTML=list.length?list.map(quizCard).join(''):`<div class="empty" style="grid-column:1/-1"><h3>No quizzes match that search</h3><p>Try a different keyword, category or level.</p><button class="btn ghost" id="clearFilters">Clear all filters</button></div>`;
    bindFavs();
    $('#resultCount').textContent=list.length+' quiz'+(list.length===1?'':'zes')+' found';
    const cf=$('#clearFilters');if(cf)cf.onclick=()=>{catSel.value='';lvlSel.value='';search.value='';$('#favOnly').checked=false;render()};
  }
  [catSel,lvlSel,sortSel].forEach(el=>el.onchange=render);search.oninput=render;$('#favOnly').onchange=render;
  render();
  const custom=store.get('custom',[]);
  if(custom.length){$('#customSection').style.display='';$('#customGrid').innerHTML=custom.map(c=>`<article class="card"><div class="thumb"><img src="${catById(c.cat).img}" alt="${esc(c.title)}"><span class="chip indigo">Your quiz</span></div><div class="body"><div class="eyebrow">${catById(c.cat).ico} ${esc(catById(c.cat).name)} · ${c.questions.length} questions</div><h3 style="margin:0">${esc(c.title)}</h3><p class="meta" style="margin:0">${esc(c.desc||'A quiz created by you in QuizArena Studio.')}</p><div class="actions"><a class="btn small lime" href="play.html?custom=${c.id}">▶ Play</a><button class="btn small ghost" data-del="${c.id}">Delete</button></div></div></article>`).join('');
    $$('#customGrid [data-del]').forEach(b=>b.onclick=()=>{store.set('custom',store.get('custom',[]).filter(x=>x.id!==b.dataset.del));toast('Custom quiz deleted.');initQuizzes()});}
}

/* ---------------- play engine ---------------- */
function initPlay(){
  const params=new URLSearchParams(location.search);
  const isDaily=params.get('daily')==='1';
  let title,catId,secs,rawQuestions,quizId=null;
  if(params.get('custom')){
    const c=store.get('custom',[]).find(x=>x.id===params.get('custom'));
    if(!c){$('#playShell').innerHTML='<div class="empty"><h2>Quiz not found</h2><p>This custom quiz may have been deleted.</p><a class="btn" href="quizzes.html">Browse quizzes</a></div>';return}
    title=c.title;catId=c.cat;secs=20;rawQuestions=c.questions;
  }else{
    const q=quizById(params.get('quiz'))||dailyQuiz();
    title=q.title;catId=q.cat;secs=q.secs;quizId=q.id;
    if(q.mixed){rawQuestions=shuffle(CATEGORIES.flatMap(c=>QUESTIONS[c.id].map(x=>({q:x,cat:c.id})))).slice(0,10).map(x=>x.q)}
    else rawQuestions=QUESTIONS[q.cat];
  }
  const questions=shuffle(rawQuestions).slice(0,10).map(([text,opts,ans,why])=>{
    const order=shuffle(opts.map((o,i)=>({o,correct:i===ans})));
    return {text,opts:order.map(x=>x.o),ans:order.findIndex(x=>x.correct),why};
  });
  let idx=0,score=0,streak=0,bestStreak=0,correct=0,timer=null,timeLeft=secs,locked=false;
  const lifelines={fifty:true,time:true,skip:true};
  const answers=[];
  const shapes=[['A','#ff5a5f'],['B','#4b3bff'],['C','#ffb020'],['D','#00b8a9']];
  function render(){
    locked=false;timeLeft=secs;
    const q=questions[idx];
    $('#playShell').innerHTML=`
      <div class="play-head"><div><div class="eyebrow">${isDaily?'📅 Daily Challenge · ':''}${esc(title)}</div>
      <div class="meta">Question ${idx+1} of ${questions.length} · 🔥 streak ${streak}</div></div>
      <div style="text-align:right"><div class="score-big" id="scoreBig">${score.toLocaleString()}</div><div class="meta">points</div></div></div>
      <div class="progress"><i style="width:${idx/questions.length*100}%"></i></div>
      <div class="timerbar" id="timerBar"><i style="width:100%"></i></div>
      <div class="meta" style="margin-top:6px">⏱️ <b id="timeText">${secs}</b> seconds left</div>
      <div class="q-card"><div class="q-text">${esc(q.text)}</div>
        <div class="answers">${q.opts.map((o,i)=>`<button class="ans" data-i="${i}"><span class="shape" style="background:${shapes[i][1]}">${shapes[i][0]}</span>${esc(o)}</button>`).join('')}</div>
        <div id="explainBox"></div>
        <div class="lifelines">
          <button class="btn small ghost" id="lifeFifty" ${lifelines.fifty?'':'disabled'}>✂️ 50:50</button>
          <button class="btn small ghost" id="lifeTime" ${lifelines.time?'':'disabled'}>⏱️ +10 seconds</button>
          <button class="btn small ghost" id="lifeSkip" ${lifelines.skip?'':'disabled'}>⏭️ Skip question</button>
          <button class="btn small ghost" id="quitBtn" style="margin-left:auto">Quit quiz</button>
        </div></div>`;
    $$('.ans').forEach(b=>b.onclick=()=>answer(+b.dataset.i));
    $('#lifeFifty').onclick=()=>{if(locked||!lifelines.fifty)return;lifelines.fifty=false;
      const wrong=shuffle(q.opts.map((_,i)=>i).filter(i=>i!==q.ans)).slice(0,2);
      wrong.forEach(i=>$$('.ans')[i].classList.add('hidden-opt'));
      $('#lifeFifty').disabled=true;toast('50:50 used — two wrong answers removed ✂️')};
    $('#lifeTime').onclick=()=>{if(locked||!lifelines.time)return;lifelines.time=false;timeLeft+=10;$('#lifeTime').disabled=true;toast('+10 seconds added ⏱️')};
    $('#lifeSkip').onclick=()=>{if(locked||!lifelines.skip)return;lifelines.skip=false;clearInterval(timer);answers.push({q:q.text,your:'Skipped',right:q.opts[q.ans],why:q.why,ok:false});streak=0;toast('Question skipped ⏭️');next()};
    $('#quitBtn').onclick=()=>{clearInterval(timer);if(confirm('Quit this quiz? Your progress in this round will be lost.'))location.href='quizzes.html';else startTimer()};
    startTimer();
  }
  function startTimer(){
    clearInterval(timer);const total=secs;
    timer=setInterval(()=>{timeLeft-=0.1;
      const bar=$('#timerBar i'),txt=$('#timeText');
      if(bar)bar.style.width=Math.max(0,timeLeft/Math.max(total,timeLeft)*100)+'%';
      if(txt)txt.textContent=Math.ceil(Math.max(0,timeLeft));
      const tb=$('#timerBar');if(tb)tb.classList.toggle('low',timeLeft<=5);
      if(timeLeft<=0){clearInterval(timer);answer(-1)}
    },100);
  }
  function answer(choice){
    if(locked)return;locked=true;clearInterval(timer);
    const q=questions[idx],ok=choice===q.ans;
    $$('.ans').forEach((b,i)=>{b.disabled=true;b.classList.remove('hidden-opt');
      if(i===q.ans)b.classList.add('correct');else if(i===choice)b.classList.add('wrong')});
    let gained=0;
    if(ok){streak++;bestStreak=Math.max(bestStreak,streak);correct++;
      gained=100+Math.round(Math.max(0,timeLeft))*5+(streak>=3?50:0);score+=gained;
      const sb=$('#scoreBig');if(sb){sb.textContent=score.toLocaleString();sb.classList.add('pop');setTimeout(()=>sb.classList.remove('pop'),450)}
    }else streak=0;
    answers.push({q:q.text,your:choice>=0?q.opts[choice]:'Time up',right:q.opts[q.ans],why:q.why,ok});
    $('#explainBox').innerHTML=`<div class="explain"><b>${ok?'✅ Correct! +'+gained+' points':choice<0?'⏰ Time up!':'❌ Not quite.'}</b> ${esc(q.why)}</div>
      <button class="btn lime" id="nextBtn" style="margin-top:16px">${idx+1<questions.length?'Next question →':'See my result 🏆'}</button>`;
    $('#nextBtn').onclick=next;$('#nextBtn').focus();
  }
  function next(){idx++;if(idx<questions.length)render();else finish()}
  function finish(){
    const p=profile(),today=new Date().toDateString();
    if(p.lastDay!==today){const yesterday=new Date(Date.now()-864e5).toDateString();p.dayStreak=p.lastDay===yesterday?p.dayStreak+1:1;p.lastDay=today}
    p.xp+=score;p.played++;p.correct+=correct;p.answered+=questions.length;
    p.bestStreak=Math.max(p.bestStreak,bestStreak);
    if(!p.cats.includes(catId))p.cats.push(catId);
    if(isDaily)p.dailyDone=today;
    const perfect=correct===questions.length;
    const newBadges=awardBadges(p,{perfect,bestStreak,score,daily:isDaily});
    saveProfile(p);
    if(quizId){const best=store.get('best',{});if(!best[quizId]||score>best[quizId])best[quizId]=score;store.set('best',best)}
    const hist=store.get('history',[]);hist.unshift({title,score,correct,total:questions.length,date:new Date().toISOString(),daily:isDaily});store.set('history',hist.slice(0,50));
    const pct=Math.round(correct/questions.length*100);
    const verdict=pct===100?'Perfect score — arena legend! 👑':pct>=80?'Outstanding! The podium is in sight.':pct>=60?'Great round! A little more practice and you are unstoppable.':pct>=40?'Good effort — review the answers below and try again.':'Every champion started somewhere. Review and rematch!';
    $('#playShell').innerHTML=`<div class="q-card" style="text-align:center">
      <div class="eyebrow">${esc(title)} · complete</div><h2>${verdict}</h2>
      <div class="result-ring" style="--p:${pct}%"><div><span><b>${correct}/${questions.length}</b><span class="meta">correct</span></span></div></div>
      <div class="kpi-grid" style="text-align:left;margin:22px 0">
        <div class="kpi"><b>${score.toLocaleString()}</b><span>Points earned</span></div>
        <div class="kpi"><b>+${score.toLocaleString()} XP</b><span>Total XP ${p.xp.toLocaleString()}</span></div>
        <div class="kpi"><b>🔥 ${bestStreak}</b><span>Best answer streak</span></div>
        <div class="kpi"><b>${pct}%</b><span>Accuracy this round</span></div></div>
      ${newBadges.length?`<p><b>New badge${newBadges.length>1?'s':''} unlocked:</b> ${newBadges.map(b=>b.ico+' '+esc(b.name)).join(' · ')}</p>`:''}
      <div class="actions" style="justify-content:center">
        <button class="btn lime" id="againBtn">↻ Play again</button>
        <a class="btn" href="leaderboard.html">🏆 Leaderboard</a>
        <a class="btn ghost" href="quizzes.html">More quizzes</a>
        <button class="btn ghost" id="shareBtn">📋 Copy result</button></div></div>
      <h3 style="margin-top:30px">Answer review</h3>
      ${answers.map((a,i)=>`<div class="review-row"><b>${i+1}. ${esc(a.q)}</b><br>
        <span class="pill ${a.ok?'ok':'bad'}">${a.ok?'✅ Correct':'❌ Your answer: '+esc(a.your)}</span>
        ${a.ok?'':` <span class="pill ok">Right answer: ${esc(a.right)}</span>`}
        <p class="meta" style="margin:8px 0 0">${esc(a.why)}</p></div>`).join('')}`;
    $('#againBtn').onclick=()=>location.reload();
    $('#shareBtn').onclick=async()=>{const text=`🏆 I scored ${score.toLocaleString()} points (${correct}/${questions.length}) on "${title}" at QuizArena! Can you beat me?`;
      try{await navigator.clipboard.writeText(text);toast('Result copied — paste it anywhere to challenge friends 📋')}catch(e){toast(text)}};
    window.scrollTo({top:0,behavior:'smooth'});
  }
  render();
}

/* ---------------- leaderboard ---------------- */
function initLeaderboard(){
  let tab='all';
  function render(){
    const factor=tab==='daily'?0.04:tab==='weekly'?0.28:1;
    const u=currentUser(),p=profile();
    let rows=PLAYERS.map(pl=>({name:pl.name,city:pl.city,xp:Math.round(pl.xp*factor),streak:pl.streak,me:false}));
    if(p.xp>0)rows.push({name:u?u.name:'You',city:'Your arena',xp:Math.round(p.xp*(tab==='all'?1:factor))+ (tab==='all'?0:120),streak:p.dayStreak,me:true});
    rows.sort((a,b)=>b.xp-a.xp);
    const top3=rows.slice(0,3),order=[top3[1],top3[0],top3[2]].filter(Boolean),medals=top3.length>2?['🥈','🥇','🥉']:['🥇','🥈'];
    $('#podium').innerHTML=order.map((r,i)=>`<div class="pod ${medals[i]==='🥇'?'first':''}"><div class="medal">${medals[i]}</div><b>${esc(r.name)}${r.me?' (you)':''}</b><span class="meta">${esc(r.city)}</span><div class="xp">${r.xp.toLocaleString()} XP</div><span class="meta">🔥 ${r.streak}-day streak</span></div>`).join('');
    $('#boardBody').innerHTML=rows.map((r,i)=>`<tr class="${r.me?'me':''}"><td><b>${i+1}</b></td><td><b>${esc(r.name)}</b>${r.me?' ⭐':''}<br><span class="meta">${esc(r.city)}</span></td><td>🔥 ${r.streak} days</td><td><b>${r.xp.toLocaleString()} XP</b></td></tr>`).join('');
    $$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
    const myRank=rows.findIndex(r=>r.me);
    $('#myRank').textContent=p.xp>0?`You are ranked #${myRank+1} on the ${tab==='all'?'all-time':tab} board with ${p.xp.toLocaleString()} XP. Keep playing to climb!`:'Play your first quiz and your name will appear on this board.';
  }
  $$('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
  render();
}

/* ---------------- create studio ---------------- */
function initCreate(){
  if(!requireUser())return;
  $('#qCat').innerHTML=CATEGORIES.map(c=>`<option value="${c.id}">${c.ico} ${esc(c.name)}</option>`).join('');
  let count=0;
  function addQuestion(){
    count++;
    const div=document.createElement('div');div.className='review-row q-block';
    div.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b>Question ${count}</b><button type="button" class="btn small ghost rm-q">Remove</button></div>
      <label>Question text</label><input class="in q-text-in" style="width:100%" placeholder="e.g. What is the capital of France?">
      <div class="grid g2" style="margin-top:10px">${[0,1,2,3].map(i=>`<label style="margin:0">Option ${'ABCD'[i]}<input class="in q-opt" style="width:100%" placeholder="Option ${'ABCD'[i]}"></label>`).join('')}</div>
      <label>Correct answer</label><select class="in q-ans" style="width:100%">${[0,1,2,3].map(i=>`<option value="${i}">Option ${'ABCD'[i]}</option>`).join('')}</select>
      <label>Explanation (shown after answering)</label><input class="in q-why" style="width:100%" placeholder="A short fun fact that explains the answer">`;
    $('#questionsBox').appendChild(div);
    div.querySelector('.rm-q').onclick=()=>{div.remove();renumber()};
  }
  function renumber(){$$('#questionsBox .q-block').forEach((b,i)=>b.querySelector('b').textContent='Question '+(i+1));count=$$('#questionsBox .q-block').length}
  addQuestion();addQuestion();addQuestion();
  $('#addQ').onclick=()=>{if($$('#questionsBox .q-block').length>=15)return toast('Maximum 15 questions per quiz.',true);addQuestion()};
  $('#createForm').onsubmit=e=>{
    e.preventDefault();
    const title=$('#qTitle').value.trim(),cat=$('#qCat').value,desc=$('#qDesc').value.trim();
    if(title.length<4)return toast('Give your quiz a title of at least 4 characters.',true);
    const blocks=$$('#questionsBox .q-block');
    if(blocks.length<3)return toast('Add at least 3 questions.',true);
    const questions=[];
    for(const [i,b] of blocks.entries()){
      const text=b.querySelector('.q-text-in').value.trim();
      const opts=$$('.q-opt',b).map(x=>x.value.trim());
      if(!text||opts.some(o=>!o))return toast(`Question ${i+1} is incomplete — fill the question and all 4 options.`,true);
      if(new Set(opts.map(o=>o.toLowerCase())).size<4)return toast(`Question ${i+1} has duplicate options.`,true);
      questions.push([text,opts,+b.querySelector('.q-ans').value,b.querySelector('.q-why').value.trim()||'Well played!']);
    }
    const custom=store.get('custom',[]);
    const plan=store.get('plan',null);
    if(custom.length>=2&&!plan)return toast('Free Player includes 2 custom quizzes. Upgrade to Arena Pro for unlimited quizzes.',true);
    const id='custom-'+Date.now();
    custom.unshift({id,title,cat,desc,questions,created:new Date().toISOString()});
    store.set('custom',custom);
    const p=profile();if(!p.badges.includes('creator')){p.badges.push('creator');saveProfile(p)}
    toast('🎉 Quiz published to your arena! Badge unlocked: ✏️ Quiz Creator');
    setTimeout(()=>location.href='play.html?custom='+id,900);
  };
  const custom=store.get('custom',[]);
  if(custom.length)$('#myQuizzes').innerHTML='<h3>Your published quizzes</h3>'+custom.map(c=>`<div class="review-row" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><span><b>${esc(c.title)}</b> <span class="meta">· ${esc(catById(c.cat).name)} · ${c.questions.length} questions</span></span><span class="actions"><a class="btn small lime" href="play.html?custom=${c.id}">▶ Play</a><button class="btn small ghost" data-del="${c.id}">Delete</button></span></div>`).join('');
  $$('#myQuizzes [data-del]').forEach(b=>b.onclick=()=>{store.set('custom',store.get('custom',[]).filter(x=>x.id!==b.dataset.del));toast('Quiz deleted.');location.reload()});
}

/* ---------------- pricing ---------------- */
function initPricing(){
  let yearly=false;
  function render(){
    $('#planGrid').innerHTML=PLANS.map(pl=>`<article class="card plan ${pl.pop?'pop':''}"><div class="body">
      ${pl.pop?'<span class="pill info" style="align-self:flex-start">Most popular</span>':''}
      <h3 style="margin:0">${esc(pl.name)}</h3><p class="meta" style="margin:0">${esc(pl.blurb)}</p>
      <div><span class="price">${bdt(yearly?pl.yearly:pl.monthly)}</span> <span class="meta">/ ${yearly?'year':'month'}</span></div>
      <ul>${pl.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
      <div class="actions"><button class="btn ${pl.pop?'lime':''}" data-plan="${esc(pl.name)}" style="width:100%">${pl.monthly===0?'Start free':'Choose '+esc(pl.name)}</button></div>
    </div></article>`).join('');
    $$('#planGrid [data-plan]').forEach(b=>b.onclick=()=>checkout(b.dataset.plan));
    $('#billToggle').textContent=yearly?'Showing yearly prices (2 months free) — tap for monthly':'Showing monthly prices — tap for yearly (2 months free)';
  }
  $('#billToggle').onclick=()=>{yearly=!yearly;render()};
  function checkout(name){
    const pl=PLANS.find(x=>x.name===name);
    if(pl.monthly===0){if(!currentUser()){location.href='signup.html';return}store.set('plan',{name:'Free Player',since:new Date().toISOString()});toast('Free Player activated — happy quizzing! 🎉');return}
    if(!requireUser())return;
    const base=yearly?pl.yearly:pl.monthly;
    $('#checkoutBox').innerHTML=`<h3 style="margin-top:0">Checkout — ${esc(pl.name)}</h3>
      <p class="meta">${yearly?'Yearly':'Monthly'} plan · renews automatically, cancel anytime from your dashboard.</p>
      <label>Promo code</label><div style="display:flex;gap:8px"><input class="in" id="promoIn" placeholder="Try ARENA20" style="flex:1"><button class="btn small ghost" id="promoBtn">Apply</button></div>
      <label>Payment method</label><select class="in" id="payMethod" style="width:100%"><option>bKash</option><option>Nagad</option><option>Debit / credit card</option></select>
      <label id="payLabel">bKash number</label><input class="in" id="payDetail" style="width:100%" placeholder="01XXXXXXXXX">
      <div style="display:flex;justify-content:space-between;margin:18px 0;font-size:1.1rem"><span>Total due today</span><b id="totalDue">${bdt(base)}</b></div>
      <button class="btn lime" id="payBtn" style="width:100%">Pay ${bdt(base)} & activate</button>
      <button class="btn ghost" id="cancelBtn" style="width:100%;margin-top:10px">Cancel</button>`;
    $('#checkoutModal').classList.add('show');
    let total=base;
    const labels={'bKash':'bKash number','Nagad':'Nagad number','Debit / credit card':'Card number'};
    $('#payMethod').onchange=e=>{$('#payLabel').textContent=labels[e.target.value];$('#payDetail').placeholder=e.target.value.includes('card')?'4242 4242 4242 4242':'01XXXXXXXXX'};
    $('#promoBtn').onclick=()=>{const code=$('#promoIn').value.trim().toUpperCase();const promo=PROMOS[code];
      if(!promo)return toast('That promo code is not valid.',true);
      total=Math.round(base*(1-promo.off));$('#totalDue').textContent=bdt(total);$('#payBtn').textContent='Pay '+bdt(total)+' & activate';
      toast('Promo applied: '+promo.label+' 🎉')};
    $('#cancelBtn').onclick=()=>$('#checkoutModal').classList.remove('show');
    $('#payBtn').onclick=()=>{
      const detail=$('#payDetail').value.replace(/[\s-]/g,'');
      const method=$('#payMethod').value;
      if(method.includes('card')?detail.length<16:!/^01[3-9]\d{8}$/.test(detail))return toast(method.includes('card')?'Please enter a valid 16-digit card number.':'Please enter a valid 11-digit mobile number starting with 01.',true);
      store.set('plan',{name:pl.name,cycle:yearly?'yearly':'monthly',paid:total,method,since:new Date().toISOString()});
      $('#checkoutModal').classList.remove('show');
      toast('🎉 '+pl.name+' activated! Receipt sent to your email.');
      setTimeout(()=>location.href='dashboard.html',900);
    };
  }
  render();
}

/* ---------------- auth ---------------- */
function initAuth(mode){
  const form=$('#authForm');if(!form)return;
  form.onsubmit=async e=>{
    e.preventDefault();
    const email=form.email.value.trim().toLowerCase();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return toast('Please enter a valid email address.',true);
    const users=store.get('users',{});
    if(mode==='signup'){
      const name=form.name.value.trim(),pw=form.password.value;
      if(name.length<2)return toast('Please enter your name.',true);
      if(pw.length<6)return toast('Password must be at least 6 characters.',true);
      if(users[email])return toast('An account with this email already exists — log in instead.',true);
      const salt=Math.random().toString(36).slice(2,10);
      users[email]={name,salt,hash:await hashPw(pw,salt),joined:new Date().toISOString()};
      store.set('users',users);store.set('session',{name,email});
      toast('Welcome to QuizArena, '+name.split(' ')[0]+'! 🎉');setTimeout(()=>location.href='dashboard.html',700);
    }else if(mode==='login'){
      const pw=form.password.value,u=users[email];
      if(!u)return toast('No account found for this email — create one first.',true);
      if(await hashPw(pw,u.salt)!==u.hash)return toast('Incorrect password. Try again or reset it below.',true);
      store.set('session',{name:u.name,email});
      toast('Welcome back, '+u.name.split(' ')[0]+'! 👋');setTimeout(()=>location.href='dashboard.html',700);
    }else{
      const pw=form.password.value,u=users[email];
      if(!u)return toast('No account found for this email.',true);
      if(pw.length<6)return toast('New password must be at least 6 characters.',true);
      u.salt=Math.random().toString(36).slice(2,10);u.hash=await hashPw(pw,u.salt);
      users[email]=u;store.set('users',users);
      toast('Password reset successful — log in with your new password. 🔐');
      setTimeout(()=>location.href='login.html',900);
    }
  };
}

/* ---------------- dashboard ---------------- */
function initDashboard(){
  if(!requireUser())return;
  const u=currentUser(),p=profile(),plan=store.get('plan',null);
  const level=Math.floor(p.xp/1000)+1,into=p.xp%1000;
  $('#dashHead').innerHTML=`<div class="eyebrow">Your arena</div><h2>👋 ${esc(u.name)}</h2>
    <p class="meta">${esc(u.email)} · Level ${level} player · ${plan?esc(plan.name)+' plan':'Free Player plan'}${plan&&plan.since?' since '+new Date(plan.since).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):''}</p>
    <div class="progress" style="max-width:520px"><i style="width:${into/10}%"></i></div>
    <p class="meta">${into.toLocaleString()} / 1,000 XP to Level ${level+1}</p>`;
  $('#dashKpis').innerHTML=`
    <div class="kpi"><b>${p.xp.toLocaleString()}</b><span>Total XP</span></div>
    <div class="kpi"><b>${p.played}</b><span>Quizzes finished</span></div>
    <div class="kpi"><b>${p.answered?Math.round(p.correct/p.answered*100):0}%</b><span>Accuracy (${p.correct}/${p.answered})</span></div>
    <div class="kpi"><b>🔥 ${p.dayStreak}</b><span>Day streak · best answer streak ${p.bestStreak}</span></div>`;
  $('#badgeGrid').innerHTML=BADGES.map(b=>`<div class="badge ${p.badges.includes(b.id)?'':'locked'}"><div class="ico">${b.ico}</div><b>${esc(b.name)}</b><p class="meta" style="margin:4px 0 0">${esc(b.desc)}</p><span class="pill ${p.badges.includes(b.id)?'ok':'warn'}">${p.badges.includes(b.id)?'Unlocked':'Locked'}</span></div>`).join('');
  const hist=store.get('history',[]);
  $('#historyBox').innerHTML=hist.length?`<table><thead><tr><th>Quiz</th><th>Score</th><th>Correct</th><th>Date</th></tr></thead><tbody>
    ${hist.slice(0,12).map(h=>`<tr><td><b>${esc(h.title)}</b>${h.daily?' <span class="pill info">Daily</span>':''}</td><td>${h.score.toLocaleString()} pts</td><td>${h.correct}/${h.total}</td><td>${new Date(h.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</td></tr>`).join('')}</tbody></table>`
    :`<div class="empty"><h3>No quizzes played yet</h3><p>Your results will appear here.</p><a class="btn lime" href="quizzes.html">Play your first quiz</a></div>`;
  const favList=QUIZZES.filter(q=>favs().includes(q.id));
  $('#favBox').innerHTML=favList.length?`<div class="grid g3">${favList.map(quizCard).join('')}</div>`:`<p class="meta">No favourites yet — tap ♡ on any quiz to save it here.</p>`;
  bindFavs();
  const custom=store.get('custom',[]);
  $('#customBox').innerHTML=custom.length?custom.map(c=>`<div class="review-row" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center"><span><b>${esc(c.title)}</b> <span class="meta">· ${c.questions.length} questions</span></span><a class="btn small lime" href="play.html?custom=${c.id}">▶ Play</a></div>`).join(''):`<p class="meta">You have not created a quiz yet. <a href="create.html" style="color:var(--indigo);font-weight:800">Open QuizArena Studio →</a></p>`;
  $('#nameForm').onsubmit=e=>{e.preventDefault();const name=$('#nameIn').value.trim();
    if(name.length<2)return toast('Please enter a valid name.',true);
    const users=store.get('users',{});if(users[u.email]){users[u.email].name=name;store.set('users',users)}
    store.set('session',{name,email:u.email});toast('Display name updated ✅');setTimeout(()=>location.reload(),700)};
  $('#nameIn').value=u.name;
  if(plan&&plan.name!=='Free Player')$('#planBox').innerHTML=`<p><b>${esc(plan.name)}</b> (${esc(plan.cycle||'monthly')}) — paid ${bdt(plan.paid||0)} via ${esc(plan.method||'—')}.</p><button class="btn small ghost" id="cancelPlan">Cancel plan</button>`;
  else $('#planBox').innerHTML=`<p class="meta">You are on the Free Player plan.</p><a class="btn small lime" href="pricing.html">Upgrade to Arena Pro</a>`;
  const cp=$('#cancelPlan');if(cp)cp.onclick=()=>{store.set('plan',{name:'Free Player',since:new Date().toISOString()});toast('Plan cancelled — you are back on Free Player.');setTimeout(()=>location.reload(),700)};
}

/* ---------------- contact ---------------- */
function initContact(){
  const form=$('#contactForm');if(!form)return;
  form.onsubmit=e=>{e.preventDefault();
    const name=form.name.value.trim(),email=form.email.value.trim(),msg=form.message.value.trim();
    if(name.length<2)return toast('Please enter your name.',true);
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return toast('Please enter a valid email address.',true);
    if(msg.length<10)return toast('Please write a message of at least 10 characters.',true);
    const list=store.get('messages',[]);list.push({name,email,topic:form.topic.value,msg,at:new Date().toISOString()});store.set('messages',list);
    form.reset();toast('Message sent! We reply within one working day. 💌')};
}

document.addEventListener('DOMContentLoaded',()=>{
  initChrome();
  const page=document.body.dataset.page;
  ({home:initHome,quizzes:initQuizzes,play:initPlay,leaderboard:initLeaderboard,create:initCreate,pricing:initPricing,dashboard:initDashboard,contact:initContact,
    login:()=>initAuth('login'),signup:()=>initAuth('signup'),forgot:()=>initAuth('forgot')}[page]||(()=>{}))();
});
