{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TG='https://t.me/sscod2010fr';

/* ---------- масштаб полотна 1920 ---------- */
function scale(){
  const w=root.clientWidth;
  root.style.setProperty('--s',(w/1920).toFixed(5));
  root.style.setProperty('--hs',Math.max(w/1920,.55).toFixed(5));
}
scale(); addEventListener('resize',scale);

/* ---------- появление при прокрутке ---------- */
const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('in');e.target.dispatchEvent(new Event('reveal'));io.unobserve(e.target)}}},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
const watch=el=>{ if(reduce){el.classList.add('in');requestAnimationFrame(()=>el.dispatchEvent(new Event('reveal')));} else io.observe(el); };

/* ================= ДАННЫЕ ================= */
const TYPES=[
 {n:'Сайт-визитка',sh:'Визитка',p:'от 40 000 ₽',t:'1–2 недели',mk:'card',
  lead:'Аккуратное присутствие в интернете: кто вы, что предлагаете и как с вами связаться.',
  who:'Специалисты, мастера, небольшие компании',in:'1–3 страницы: услуги, контакты, форма заявки, адаптив под телефоны',
  note:'Без индивидуальной CRM, каталога и сложных анимаций.'},
 {n:'Лендинг',sh:'Лендинг',p:'от 60 000 ₽',t:'1–5 недель',mk:'landing',
  lead:'Одна страница под одну услугу, товар или рекламную кампанию — ведёт посетителя от первого экрана к заявке.',
  who:'Запуск рекламы, проверка спроса, продукт или мероприятие',in:'Basic — 5–8 блоков, от 60 000 ₽ · Business — 7–12 блоков и тексты, от 90 000 ₽ · Premium — 10–15 блоков, арт-дирекшн, от 150 000 ₽',
  note:'Правки: 1–3 круга в зависимости от пакета.'},
 {n:'Многостраничный сайт',sh:'Многостраничный',p:'от 100 000 ₽',t:'3–5 недель',mk:'multi',
  lead:'Несколько страниц о компании и услугах с удобным меню и панелью управления.',
  who:'Сервисы, студии, клиники, компании с несколькими услугами',in:'До 7 типовых страниц: меню, услуги, цены, контакты, CMS и формы',
  note:'Тексты и фото — по смете отдельно.'},
 {n:'Корпоративный сайт',sh:'Корпоративный',p:'от 150 000 ₽',t:'4–6 недель',mk:'corp',
  lead:'Полное представление о бизнесе: отвечает на вопросы клиента ещё до первого звонка.',
  who:'B2B-компании, производства, агентства',in:'До 15 страниц: кейсы, команда, услуги, новости, CMS',
  note:'Сложные интеграции и личный кабинет — отдельно.'},
 {n:'Премиальный корпоративный',sh:'Премиальный',p:'от 250 000 ₽',t:'6–10 недель',mk:'premium',
  lead:'Сайт бренда с собственной дизайн-системой и продуманной анимацией.',
  who:'Бренды, девелоперы, премиальные услуги',in:'Индивидуальная дизайн-система, кейсы, анимации, CMS',
  note:'Фото, видео, 3D и сложные интеграции — отдельно.'},
 {n:'Сайт-каталог',sh:'Каталог',p:'от 150 000 ₽',t:'4–7 недель',mk:'catalog',
  lead:'Ассортимент, в котором легко выбрать: покупатель сам находит позицию и отправляет запрос.',
  who:'Мебель, стройматериалы, оборудование, опт',in:'Категории, карточки, фильтры, поиск, запрос КП',
  note:'Без корзины и оплаты. Объём наполнения согласуется.'},
 {n:'Сайт с бронированием',sh:'Бронирование',p:'от 150 000 ₽',t:'4–7 недель',mk:'booking',
  lead:'Запись и бронь без звонков: клиент сам выбирает услугу, дату и время.',
  who:'Салоны, клиники, студии, отели, аренда',in:'Каталог услуг или номеров, подключение готового сервиса записи',
  note:'Абонентская плата сервиса записи — отдельно.'},
 {n:'Интернет-магазин',sh:'Магазин',p:'от 250 000 ₽',t:'5–9 недель',mk:'shop',
  lead:'Продажи онлайн — от корзины до доставки. Клиент выбирает, оплачивает и отслеживает заказ сам.',
  who:'Одежда, косметика, товары для дома и хобби',in:'Каталог, корзина, оплата, доставка, заказы, CMS',
  note:'Обмен с 1С и наполнение сверх лимита — отдельно.'},
 {n:'Магазин с интеграциями',sh:'Магазин + 1С',p:'от 400 000 ₽',t:'8–14 недель',mk:'shopint',
  lead:'Интернет-магазин, связанный с вашими учётными системами: остатки, цены и заказы синхронизируются сами.',
  who:'Магазины с большим ассортиментом и складом',in:'Интернет-магазин + обмен с 1С/CRM, остатки, логистика',
  note:'Смета — после проверки API и учётных систем.'},
 {n:'Редизайн сайта',sh:'Редизайн',p:'от 80 000 ₽',t:'3–7 недель',mk:'redesign',
  lead:'Новая жизнь действующего сайта, когда он выглядит устаревшим и не приносит заявок.',
  who:'Старый дизайн, неудобно с телефона, мало обращений',in:'Аудит, обновление интерфейса, перенос согласованных страниц',
  note:'Миграция SEO, данных и серверной части — отдельно.'},
 {n:'Веб-платформа',sh:'Платформа',p:'от 750 000 ₽',t:'12–24 недели',mk:'platform',
  lead:'Сервис с личными кабинетами и бизнес-процессами внутри — для сложных задач.',
  who:'Порталы, сервисы для клиентов и сотрудников',in:'Роли и личные кабинеты, база данных, бизнес-процессы',
  note:'Только после аналитики и технического задания.'}
];

/* ---------- мини-макеты ---------- */
const bar='<div class="mk-bar"><i></i><i></i><i></i><u></u></div>';
const L=(w,c='')=>`<div class="l ${c}" style="width:${w}%"></div>`;
const K=(h,s='')=>`<div class="k" style="height:${h}px;${s}"></div>`;
const card3=n=>`<div class="r">${Array.from({length:n},()=>`<div class="c f">${K(54)}${L(80,'h')}${L(50)}</div>`).join('')}</div>`;
function mock(k){
  let w='';
  switch(k){
    case 'card': w=`<div class="r" style="justify-content:space-between">${L(22,'h')}<div class="r" style="width:45%">${L(30)}${L(30)}${L(30)}</div></div><div class="r" style="align-items:center;margin-top:8px">${K(90,'width:90px;flex:none')}<div class="c f">${L(85,'h')}${L(70)}${L(55)}<div class="a"></div></div></div>${K(26)}${K(26)}${K(26)}`;break;
    case 'landing': w=`${L(70,'h')}${L(52,'h')}${L(60)}<div class="a" style="margin:4px 0 8px"></div><div class="r">${K(64,'flex:1')}${K(64,'flex:1')}${K(64,'flex:1')}</div>${L(40)}<div class="r">${K(30,'flex:2')}${K(30,'flex:2')}<div class="a" style="flex:1;height:30px"></div></div>`;break;
    case 'multi': case 'corp': case 'premium':
      w=`<div class="r" style="justify-content:space-between">${L(20,'h')}<div class="r" style="width:${k==='multi'?40:55}%">${L(25)}${L(25)}${L(25)}${k!=='multi'?L(25):''}</div></div><div class="r" style="margin-top:6px"><div class="c f" style="padding-top:10px">${L(90,'h')}${L(70,'h')}${L(80)}<div class="a" style="margin-top:4px"></div></div>${K(110,'flex:1'+(k==='premium'?';background:linear-gradient(135deg,#1d2a33,#0d0d10)':''))}</div><div class="r">${K(46,'flex:1')}${K(46,'flex:1')}${k!=='multi'?K(46,'flex:1'):''}</div>${k==='corp'||k==='premium'?`<div class="r">${K(46,'flex:1')}${K(46,'flex:1')}${K(46,'flex:1')}</div>`:''}`;break;
    case 'catalog': w=`<div class="r"><div class="c" style="width:70px;flex:none;gap:8px">${L(80,'h')}${L(100)}${L(85)}${L(70)}${L(80,'h')}${L(60)}</div><div class="c f" style="gap:10px">${K(20)}${card3(3)}${card3(3)}</div></div>`;break;
    case 'booking': w=`${L(45,'h')}<div class="r">${K(28,'flex:1')}${K(28,'flex:1')}${K(28,'flex:1')}</div><div class="cal">${['o','o','','','','','','','','','on','','','','','','','','','','','','','','','o','o','o'].map(c=>`<i class="${c}"></i>`).join('')}</div><div class="r">${K(20,'flex:1')}${K(20,'flex:1;background:#13232E;border-color:#82C4ED')}${K(20,'flex:1')}${K(20,'flex:1')}</div><div class="a" style="width:100%;height:26px"></div>`;break;
    case 'shop': case 'shopint': w=`<div class="r" style="justify-content:space-between;align-items:center">${L(22,'h')}<div class="r" style="width:40%;align-items:center">${L(40)}${L(40)}${K(16,'width:16px;flex:none')}</div></div><div class="r" style="gap:14px;margin-top:6px"><div class="c f">${K(140)}<div class="r">${K(34,'flex:1')}${K(34,'flex:1')}${K(34,'flex:1')}</div></div><div class="c f" style="gap:9px">${L(40)}${L(90,'h')}${L(40,'h')}<div class="r">${K(22,'width:22px;flex:none')}${K(22,'width:22px;flex:none')}${K(22,'width:22px;flex:none')}</div><div class="a" style="width:100%;height:26px"></div>${L(80)}${L(65)}</div></div>${k==='shopint'?`<div class="r" style="align-items:center;gap:10px;margin-top:4px">${K(28,'flex:1')}<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#82C4ED" stroke-width="1.5"><path d="M4 9 H18 L14 5 M20 15 H6 L10 19"/></svg>${K(28,'flex:1')}</div>`:''}`;break;
    case 'redesign': return `<div class="mk-pair"><div><p class="mk-tag">До</p><div class="mk">${bar}<div class="mk-w" style="gap:6px">${L(100)}<div class="r">${L(25)}${L(25)}${L(25)}${L(25)}</div>${K(44)}${L(95)}${L(88)}${L(92)}${L(80)}${L(94)}<div class="r">${K(34,'flex:1')}${K(34,'flex:1')}${K(34,'flex:1')}</div>${L(90)}${L(60)}</div></div></div><div><p class="mk-tag a">После</p><div class="mk">${bar}<div class="mk-w">${L(40,'h')}<div style="height:10px"></div>${L(85,'h')}${L(60,'h')}${L(70)}<div class="a"></div>${K(60)}<div class="r">${K(30,'flex:1')}${K(30,'flex:1')}</div></div></div></div></div>`;
    case 'platform': w=`<div class="r" style="gap:10px"><div class="c" style="width:60px;flex:none;gap:9px">${L(80,'h')}${L(90)}${L(70)}${L(85)}${L(60)}${L(75)}</div><div class="c f" style="gap:10px"><div class="r">${K(40,'flex:1')}${K(40,'flex:1')}${K(40,'flex:1')}</div><div class="k" style="height:90px;display:flex;align-items:flex-end;gap:6px;padding:10px">${[40,65,50,80,55,90,70].map(h=>`<i style="flex:1;height:${h}%;background:${h===90?'#82C4ED':'#2A2A30'};border-radius:2px"></i>`).join('')}</div>${L(100)}${L(100)}${L(80)}</div></div>`;break;
  }
  return `<div class="mk">${bar}<div class="mk-w">${w}</div></div>`;
}

/* ================= 2. ЗАЧЕМ ВАМ САЙТ ================= */
const why=$('#why'); watch(why);
const fds=$('#fds'), fdList=$$('.fd',fds);
const desktopFd=()=>root.clientWidth>900;
let hoverUsed=false, closeT=null;
fds.classList.add('hinting');
function openFd(fd,on){
  if(on){ fdList.forEach(o=>{if(o!==fd)setFd(o,false)}); }
  setFd(fd,on);
}
function setFd(fd,on){fd.classList.toggle('on',on);$('.fd-art',fd).setAttribute('aria-expanded',on)}
function stopHint(){ if(!hoverUsed){hoverUsed=true;fds.classList.remove('hinting');} }
fdList.forEach(fd=>{
  const art=$('.fd-art',fd);
  let openT; fd.addEventListener('mouseenter',()=>{ if(!desktopFd())return; clearTimeout(closeT); stopHint(); if(fdList.some(f=>f.classList.contains('on'))) return openFd(fd,true); openT=setTimeout(()=>openFd(fd,true),650); });
  fd.addEventListener('mouseleave',()=>clearTimeout(openT));
  art.addEventListener('click',()=>clearTimeout(openT));
  fd.addEventListener('mouseleave',()=>{ if(!desktopFd())return; closeT=setTimeout(()=>{ if(!fd.contains(document.activeElement)||document.activeElement===art) setFd(fd,false); },320); });
  art.addEventListener('click',()=>{ stopHint(); if(!desktopFd()){ openFd(fd,true); return; } openFd(fd,!fd.classList.contains('on')); });
});
document.addEventListener('pointerdown',e=>{ if(desktopFd() && !e.target.closest('.fd')) fdList.forEach(f=>setFd(f,false)); });
/* телефон: папки — вкладки, одна всегда открыта */
function tabsMode(){ if(!desktopFd()){ fds.classList.remove('hinting'); if(!fdList.some(f=>f.classList.contains('on'))) openFd(fdList[0],true); } }
tabsMode(); addEventListener('resize',tabsMode);
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && desktopFd()) fdList.forEach(f=>setFd(f,false)); });
/* форма заявки: статического бэкенда нет — собираем текст, копируем и открываем Telegram */
$('#lead').addEventListener('submit',async e=>{
  e.preventDefault();
  const f=e.target, st=$('.lead-st',f), c=f.contact, n=f.name;
  c.parentElement.classList.toggle('err',!c.value.trim());
  if(!c.value.trim()){ st.className='lead-st'; st.textContent='Укажите Telegram или телефон, чтобы я мог ответить.'; c.focus(); return; }
  const msg=`Здравствуйте! Хочу обсудить сайт.\nИмя: ${n.value.trim()||'—'}\nКонтакт: ${c.value.trim()}`;
  let copied=false; try{ await navigator.clipboard.writeText(msg); copied=true; }catch(_){}
  st.className='lead-st ok';
  st.textContent=copied?'Текст заявки скопирован — вставьте его в открывшийся чат Telegram.':'Открываю Telegram — напишите в чат ваш контакт и задачу.';
  window.open(TG,'_blank','noopener');
});

/* ================= 3. ПУТЬ КЛИЕНТА ================= */
const flow=$('#flowbox'), svg=$('#flowsvg'), NS='http://www.w3.org/2000/svg';
let paths={}, flowOn=false;
const node=k=>$(`.fn[data-n="${k}"]`,flow);
function layoutFlow(){
  const b=flow.getBoundingClientRect();
  const R=k=>{const r=node(k).getBoundingClientRect();return {l:r.left-b.left,r:r.right-b.left,t:r.top-b.top,b:r.bottom-b.top,cx:(r.left+r.right)/2-b.left,cy:(r.top+r.bottom)/2-b.top}};
  const site=R('site'), lead=R('lead'), cl=R('client');
  const vertical=site.t>R('s0').b-2;
  svg.setAttribute('viewBox',`0 0 ${b.width} ${b.height}`);
  const d={};
  ['s0','s1','s2'].forEach((k,i)=>{const s=R(k);
    if(vertical){const x2=site.cx+(i-1)*site.r*.0+ (i-1)*Math.min(60,(site.r-site.l)/4), y2=site.t; d[k]=`M${s.cx} ${s.b} C${s.cx} ${(s.b+y2)/2} ${x2} ${(s.b+y2)/2} ${x2} ${y2}`;}
    else{const y2=site.cy+(i-1)*Math.min(46,(site.b-site.t)/6), x1=s.r, x2=site.l, mx=(x1+x2)/2; d[k]=`M${x1} ${s.cy} C${mx} ${s.cy} ${mx} ${y2} ${x2} ${y2}`;}
  });
  d.sl=vertical?`M${site.cx} ${site.b} V${lead.t}`:`M${site.r} ${site.cy} H${lead.l}`;
  d.lc=vertical?`M${lead.cx} ${lead.b} V${cl.t}`:`M${lead.r} ${lead.cy} H${cl.l}`;
  svg.innerHTML='';paths={};
  const heads=[];
  for(const k in d){
    const base=document.createElementNS(NS,'path'); base.setAttribute('d',d[k]); base.setAttribute('class','fpath'); svg.appendChild(base);
    const a=document.createElementNS(NS,'path'); a.setAttribute('d',d[k]); a.setAttribute('class','fpath-a'); svg.appendChild(a);
    const len=a.getTotalLength(); a.style.strokeDasharray=len; a.style.strokeDashoffset=flowOn?0:len; if(flowOn) a.style.opacity=.28;
    a.dataset.len=len; paths[k]=a;
  }
  // наконечники-стрелки у входов
  const arrow=(x,y,dir)=>{const p=document.createElementNS(NS,'path');p.setAttribute('class','fhead');p.setAttribute('d',dir==='r'?`M${x-7} ${y-5} L${x} ${y} L${x-7} ${y+5}`:`M${x-5} ${y-7} L${x} ${y} L${x+5} ${y-7}`);svg.appendChild(p);heads.push(p);};
  if(vertical){arrow(site.cx,site.t,'d');arrow(lead.cx,lead.t,'d');arrow(cl.cx,cl.t,'d');}
  else{arrow(site.l,site.cy,'r');arrow(lead.l,lead.cy,'r');arrow(cl.l,cl.cy,'r');}
  heads.forEach(h=>h.style.opacity=flowOn?1:0);
  flow._heads=heads;
}
function drawFlow(){
  flowOn=true;
  const seq=[['s0',0],['s1',120],['s2',240],['sl',1050],['lc',1450]];
  seq.forEach(([k,dl])=>{const p=paths[k];p.style.transition=`stroke-dashoffset 1s cubic-bezier(.65,0,.35,1) ${dl+350}ms`;p.style.strokeDashoffset=0;});
  flow._heads.forEach((h,i)=>{h.style.transition=`opacity .4s ${[1300,1700,2100][i]||0}ms`;h.style.opacity=1;});
  setTimeout(()=>{ for(const k in paths){paths[k].style.transition='opacity 1s';paths[k].style.opacity=.28;} startPulses(); },2600);
}
let pulseRAF=null;
function startPulses(){
  if(reduce) return;
  const g=document.createElementNS(NS,'g'), glow=document.createElementNS(NS,'circle'), dot=document.createElementNS(NS,'circle');
  glow.setAttribute('r',9);glow.setAttribute('class','pkt-g');dot.setAttribute('r',3.2);dot.setAttribute('class','pkt');g.append(glow,dot);
  let src=0, leg=0, t0=performance.now(); const legs=()=>[`s${src}`,'sl','lc'], dur=[1100,700,700], hold=900;
  const hit=k=>{const n=node(k);n.classList.add('hit');setTimeout(()=>n.classList.remove('hit'),700);};
  hit(`s${src}`);
  function tick(now){
    if(!svg.contains(g)) svg.appendChild(g);
    const L=legs(); let e=now-t0;
    if(leg<3){
      const p=paths[L[leg]], len=+p.dataset.len, k=Math.min(e/dur[leg],1), ease=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      const pt=p.getPointAtLength(len*ease); g.setAttribute('transform',`translate(${pt.x} ${pt.y})`); g.style.opacity=1;
      if(k>=1){ hit(['site','lead','client'][leg]); leg++; t0=now; }
    } else {
      g.style.opacity=0;
      if(e>hold){ src=(src+1)%3; leg=0; t0=now; hit(`s${src}`); }
    }
    pulseRAF=requestAnimationFrame(tick);
  }
  pulseRAF=requestAnimationFrame(tick);
}
layoutFlow();
let rT; addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{layoutFlow();layoutStack();},120)});
document.fonts&&document.fonts.ready.then(()=>{layoutFlow();layoutStack();});
flow.addEventListener('reveal',()=>setTimeout(drawFlow,200)); watch(flow);

/* ================= 4. СТОПКА ПАПОК ================= */
const stack=$('#stack'), cap=$('#stackcap');
TYPES.forEach((t,i)=>{
  const b=document.createElement('button');
  b.type='button';b.className='sf';b.dataset.cur='Открыть';b.setAttribute('role','listitem');b.dataset.i=i;
  b.setAttribute('aria-label',`${t.n}, ${t.p}. Открыть папку`);
  b.innerHTML=`<img class="sf-back" src="assets/folder.png" alt=""><span class="sf-sheet"><b>${t.n}</b><span>${t.p} · ${t.t}</span></span><span class="sf-front"><img src="assets/folder.png" alt=""><span class="sf-num">${String(i+1).padStart(2,'0')}</span><span class="sf-name">${t.sh}</span></span>`;
  stack.appendChild(b);
});
const sfs=$$('.sf',stack);
let gridMode=false;
function layoutStack(){
  const W=stack.parentElement.clientWidth - parseFloat(getComputedStyle(stack.parentElement).paddingLeft)*2;
  gridMode=root.clientWidth<760;
  stack.classList.toggle('grid',gridMode);
  $('.cap-n',cap).textContent=gridMode?'Нажмите на папку, чтобы открыть':'Наведите на папку';
  if(gridMode){ stack.style.height='';stack.style.width=''; sfs.forEach(s=>{s.style.left='';s.style.zIndex='';}); return; }
  const w=Math.min(W,1704), fw=w*.36, fh=fw/1.2854, shift=fw*.52, step=(w-fw-shift)/10;
  stack.style.width=w+'px'; stack.style.height=(fh+fh*.08)+'px';
  stack.style.setProperty('--fw',fw+'px'); stack.style.setProperty('--shift',shift+'px');
  sfs.forEach((s,i)=>{s.style.left=(i*step)+'px';s.style.zIndex=i+1;});
}
layoutStack(); watch(stack);
stack.addEventListener('reveal',()=>{ sfs.forEach((s,i)=>s.style.transitionDelay=`${i*55}ms`); setTimeout(()=>sfs.forEach(s=>s.style.transitionDelay=''),1400); });
function hoverStack(i){
  if(gridMode) return;
  stack.classList.toggle('hov',i!==null);
  sfs.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('after',i!==null&&j>i);});
  const t=TYPES[i];
  $('.cap-n',cap).textContent=t?t.n:'Наведите на папку';
  $('.cap-m',cap).innerHTML=t?`<b>${t.p}</b> · ${t.t} · нажмите, чтобы открыть`:'';
}
sfs.forEach((s,i)=>{
  s.addEventListener('mouseenter',()=>hoverStack(i));
  s.addEventListener('focus',()=>hoverStack(i));
  s.addEventListener('click',()=>openType(i,s));
});
stack.addEventListener('mouseleave',()=>hoverStack(null));

/* ---------- открытая папка (форматы и частые вопросы) ---------- */
const ov=$('#ov'), ovBack=$('.ov-back',ov), ovFW=$('.ov-front-wrap',ov), ovFold=$('#ovfold'), panel=$('#ovpanel');
let cur=-1, mode='type', busy=false, lastFocus=null;
const wait=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
const FAQ=[
 ['Что нужно от меня для старта?','Короткий бриф: чем вы занимаетесь, кто ваши клиенты и какой результат нужен. Плюс ссылки на сайты, которые нравятся, логотип и фото, если они есть. Если текстов нет — помогу написать: в пакетах Business и Premium это входит, в остальных считается отдельно.'],
 ['Сколько стоит содержание сайта после запуска?','Домен и хостинг оплачиваются напрямую сервисам, без наценки: обычно это от нескольких сотен до пары тысяч рублей в месяц — зависит от формата. Помогу выбрать и всё подключу.'],
 ['Смогу ли я сам менять тексты и фото?','Да. На сайтах с панелью управления (CMS) — сами, через удобный редактор, я передам инструкцию. Для простых визиток внесу правки по запросу или подключу простой редактор.'],
 ['Что если мне не понравится дизайн?','Сначала согласуем структуру, потом макет — и только после вашего «да» начинается разработка. В стоимость входят 1–3 круга правок в зависимости от пакета.'],
 ['Как проходит оплата?','По договору: 50% аванс перед стартом, 50% после приёмки готового сайта. Состав работ, сроки и цена фиксируются в смете заранее — сумма не меняется без вашего согласия.'],
 ['Сколько времени займёт проект?','От 1–2 недель для визитки до 3–6 месяцев для веб-платформы. Точный срок фиксируется в смете и отсчитывается с момента получения аванса и материалов.'],
 ['Что будет после запуска?','14–30 дней бесплатно исправляю ошибки, если они найдутся. Дальше — по желанию: техническая поддержка от 10 000 ₽ в месяц или разовые доработки.'],
 ['Сайт будет полностью моим?','Да. Домен, хостинг и все доступы оформляются на вас. Сайт — ваша собственность, вы ни от кого не зависите.'],
 ['Нужно ли созваниваться?','Не обязательно. Всё можно обсудить в переписке — так удобнее фиксировать договорённости. Созвон — если вам так комфортнее.']
];
function fill(i){
  const t=TYPES[i]; mode='type'; ov.classList.remove('faq');
  $('#ov-o').textContent=`Формат ${String(i+1).padStart(2,'0')} / ${TYPES.length}`;
  $('#ov-t').textContent=t.n;
  $('#ov-lead').textContent=t.lead;
  $('#ov-rows').innerHTML=[['Для кого',t.who],['Внутри',t.in],['Срок',t.t]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')+`<div><dt>Стоимость</dt><dd class="p">${t.p}</dd></div>`;
  $('#ov-faq').innerHTML='';
  $('#ov-note').textContent=t.note;
  $('#ov-cta').textContent='Обсудить этот формат';
  $('#ov-mock').innerHTML=mock(t.mk);
  $('#ovflabel').textContent=t.sh;
  $('#ovidx').textContent=`${String(i+1).padStart(2,'0')} / ${TYPES.length}`;
}
function fillFaq(){
  mode='faq'; ov.classList.add('faq');
  $('#ov-o').textContent='Частые вопросы';
  $('#ov-t').textContent='Ответы на главные вопросы';
  $('#ov-lead').textContent='Не нашли свой вопрос — напишите, отвечу в течение дня.';
  $('#ov-rows').innerHTML=''; $('#ov-mock').innerHTML=''; $('#ov-note').textContent='';
  $('#ov-cta').textContent='Задать свой вопрос';
  $('#ovflabel').textContent='Вопросы';
  $('#ov-faq').innerHTML=FAQ.map(([q,a],k)=>`<details class="fq"${k===0?' open':''}><summary><span>${q}</span><i aria-hidden="true"></i></summary><p>${a}</p></details>`).join('');
  // открыт только один вопрос
  const ds=$$('.fq',ov); ds.forEach(d=>d.addEventListener('toggle',()=>{ if(d.open) ds.forEach(o=>{if(o!==d)o.open=false}); }));
}
const setFold=(tr,dur)=>{[ovBack,ovFW].forEach(el=>{el.style.transition=dur?`transform ${dur}ms cubic-bezier(.16,1,.3,1)`:'none';el.style.transform=tr;});};
function foldFrom(el){ // FLIP: из исходной папки/кнопки в позицию на сцене
  const a=el.getBoundingClientRect(), b=ovFold.getBoundingClientRect();
  return `translate(${a.left+a.width/2-(b.left+b.width/2)}px,${a.top+a.height/2-(b.top+b.height/2)}px) scale(${a.width/b.width})`;
}
function panelFromFold(){
  const f=ovFold.getBoundingClientRect(), p=panel.getBoundingClientRect();
  const ix=f.left+f.width*.5, iy=f.top+f.height*.52, s=(f.width*.8)/p.width;
  return `translate(${ix-(p.left+p.width/2)}px,${iy-(p.top+p.height/2)}px) scale(${s})`;
}
async function openOv(el,fillFn){
  if(busy) return; busy=true; lastFocus=el;
  fillFn();
  ov.hidden=false; document.body.style.overflow='hidden'; fab.classList.remove('show');
  $('#ovstage').scrollTop=0;
  panel.style.transition='none'; panel.style.opacity=0;
  setFold(foldFrom(el),0); el.style.visibility='hidden';
  ov.offsetWidth;
  ov.classList.add('open');
  setFold('none',reduce?0:650);
  await wait(420); ov.classList.add('flap');
  await wait(260);
  panel.style.transform=panelFromFold(); panel.offsetWidth;
  panel.style.transition=reduce?'none':'transform .85s cubic-bezier(.16,1,.3,1), opacity .35s ease';
  panel.style.opacity=1; panel.style.transform='none';
  await wait(500); busy=false; $('.ov-x',ov).focus({preventScroll:true});
}
const openType=(i,el)=>{ cur=i; return openOv(el,()=>fill(i)); };
const openFaq=el=>openOv(el,fillFaq);
async function closeOv(){
  if(busy||ov.hidden) return; busy=true;
  panel.style.transition=reduce?'none':'transform .5s cubic-bezier(.7,0,.84,0), opacity .45s ease .1s';
  panel.style.transform=panelFromFold(); panel.style.opacity=0;
  await wait(380); ov.classList.remove('flap');
  await wait(300);
  const inView=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  const target=(lastFocus&&inView(lastFocus))?lastFocus:(mode==='type'?sfs[cur]:lastFocus);
  $$('.sf,.task,.pl-row,#faqf').forEach(x=>x.style.visibility='');
  target.style.visibility='hidden';
  setFold(foldFrom(target),reduce?0:600); ov.classList.remove('open');
  await wait(560);
  target.style.visibility=''; ov.hidden=true; document.body.style.overflow=''; busy=false;
  lastFocus.focus({preventScroll:true}); updateFab();
}
async function step(d){
  if(busy||mode!=='type') return; busy=true;
  const n=(cur+d+TYPES.length)%TYPES.length;
  panel.style.transition=reduce?'none':'transform .35s cubic-bezier(.7,0,.84,0), opacity .3s';
  panel.style.transform=panelFromFold(); panel.style.opacity=0;
  await wait(320); ov.classList.remove('flap');
  lastFocus.style.visibility=''; cur=n; lastFocus=sfs[cur];
  fill(n); await wait(220); ov.classList.add('flap'); await wait(200);
  panel.style.transition=reduce?'none':'transform .75s cubic-bezier(.16,1,.3,1), opacity .3s';
  panel.style.opacity=1; panel.style.transform='none';
  await wait(420); busy=false;
}
$$('[data-close]',ov).forEach(b=>b.addEventListener('click',closeOv));
$('#ovprev').addEventListener('click',()=>step(-1));
$('#ovnext').addEventListener('click',()=>step(1));
document.addEventListener('keydown',e=>{
  if(ov.hidden) return;
  if(e.key==='Escape') closeOv();
  if(e.key==='ArrowRight') step(1);
  if(e.key==='ArrowLeft') step(-1);
  if(e.key==='Tab'){ const f=$$('button,a[href],input,summary',ov).filter(x=>x.offsetParent); const a=f[0], z=f[f.length-1]; if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();} else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();} }
});

/* ================= «Какая у вас задача?» и список цен ================= */
const CH=[['Коротко рассказать о себе и услугах',0],['Запустить рекламу одной услуги или товара',1],['Описать компанию и несколько услуг',2],['Показать компанию, кейсы и команду',3],['Подчеркнуть уровень бренда',4],['Показать ассортимент и принимать заявки',5],['Принимать онлайн-запись и бронирования',6],['Продавать онлайн с оплатой и доставкой',7],['Связать магазин с 1С, складом и CRM',8],['Обновить устаревший сайт',9],['Дать клиентам личные кабинеты и сервис',10]];
$('#tasks').innerHTML=CH.map(([t,i],k)=>`<button class="task" type="button" data-open="${i}" data-reveal style="--i:${k}"><span class="tk">${t}</span><span class="tf">${TYPES[i].n}<img src="assets/folder-small.png" alt=""></span></button>`).join('');
$$('#tasks .task').forEach(b=>{watch(b);b.addEventListener('click',()=>openType(+b.dataset.open,b));});
const plist=$('#plist'), plT=$('#plToggle');
plist.innerHTML=TYPES.map((t,i)=>`<button class="pl-row" type="button" data-open="${i}"><span class="pl-n">${String(i+1).padStart(2,'0')}</span><span class="pl-nm">${t.n}<small>${t.t}</small></span><span class="pl-t">${t.t}</span><span class="pl-p">${t.p}</span></button>`).join('');
$$('.pl-row',plist).forEach(b=>b.addEventListener('click',()=>openType(+b.dataset.open,b)));
plT.addEventListener('click',()=>{const o=plist.hidden; plist.hidden=!o; plT.setAttribute('aria-expanded',o); plT.textContent=o?'Скрыть список':'Все цены списком'; if(o){plist.classList.remove('show');plist.offsetWidth;plist.classList.add('show');}});

/* ================= Частые вопросы и плавающая кнопка ================= */
const faqf=$('#faqf'); faqf.addEventListener('click',()=>openFaq(faqf));
const fab=$('#fab'), heroEl=$('.hero'), contactEl=$('#contact');
function updateFab(){
  if(!ov.hidden){fab.classList.remove('show');return;}
  const past=scrollY>heroEl.offsetHeight*.8, c=contactEl.getBoundingClientRect(), atEnd=c.top<innerHeight*.85;
  fab.classList.toggle('show',past&&!atEnd);
}
addEventListener('scroll',updateFab,{passive:true}); updateFab();

/* ================= 6. ЧТО ВХОДИТ ================= */
const INC=[
 ['M6 6 H50 V50 H6 Z M14 20 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M6 42 L22 28 L32 36 L40 30 L50 38','Продуманный дизайн','От адаптации шаблона до индивидуальной концепции — по выбранному пакету.'],
 ['M4 8 H38 V32 H4 Z M14 38 H28 M40 18 H52 V42 H40 Z','Адаптация под все устройства','Сайт корректно выглядит на смартфонах, планшетах, ноутбуках и больших мониторах.'],
 ['M6 26 L50 8 L42 48 L26 36 Z M26 36 L50 8','Формы заявок','Обращения приходят на почту, в мессенджер или CRM, с защитой от спама.'],
 ['M9 24 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M35 35 L50 50','SEO-основа','Метаданные, структура заголовков и карта сайта для поисковых систем.'],
 ['M6 50 H50 M12 44 V30 M24 44 V18 M36 44 V26 M48 44 V10','Аналитика','Яндекс Метрика: видно, откуда приходят клиенты и что они делают.'],
 ['M8 28 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M28 28 H50 M44 28 V36 M38 28 V34','Передача доступов','Сайт и все доступы остаются у вас, плюс понятная инструкция по правкам.']];
$('#inclist').innerHTML=INC.map(([d,h,p],k)=>`<div class="tile" data-reveal style="--i:${k}"><svg viewBox="0 0 56 56" aria-hidden="true"><path d="${d}"/></svg><h3>${h}</h3><p>${p}</p></div>`).join('');
$$('#inclist [data-reveal]').forEach(watch);

/* ================= 7. ШАГИ ================= */
const ST=[['Бриф','Вы рассказываете о задаче и присылаете сайты-референсы, которые нравятся.'],['Структура','Предлагаю план страниц и смету с учётом ваших пожеланий.'],['Дизайн','Показываю макет и вношу правки по вашим комментариям.'],['Разработка','Собираю сайт, подключаю формы и аналитику.'],['Запуск','Публикую сайт и передаю все доступы.']];
const stepsEl=$('#steps');
stepsEl.insertAdjacentHTML('beforeend',ST.map(([h,p],k)=>`<div class="st"><span class="st-pt"></span><span class="st-n">ШАГ ${k+1}</span><h3>${h}</h3><p>${p}</p></div>`).join(''));
const stEls=$$('.st',stepsEl), fillEl=$('#stepsfill');
function stepsProgress(){
  const r=stepsEl.getBoundingClientRect(), vh=innerHeight;
  const p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));
  const vert=root.clientWidth<=900;
  fillEl.style.transform=vert?`scaleY(${p})`:`scaleX(${p})`;
  stEls.forEach((s,k)=>s.classList.toggle('lit',p>=(vert?k/ST.length+.02:k/(ST.length-1)*.94+.01)));
}
addEventListener('scroll',stepsProgress,{passive:true}); addEventListener('resize',stepsProgress); stepsProgress();

/* ================= 8. УСЛОВИЯ ================= */
const CHAIN=[['Договор и смета',0],['Аванс 50%',1],['Дизайн и разработка',0],['Приёмка',0],['Остаток 50%',1],['Запуск',0]];
const arrowSvg='<svg viewBox="0 0 26 12" aria-hidden="true"><path d="M1 6 H23 M18 1.5 L23.5 6 L18 10.5"/></svg>';
const chain=$('#chain');
chain.innerHTML=CHAIN.map(([t,a],k)=>`<span class="chip${a?' a':''}" style="--i:${k*2}">${t}</span>`).join('').replace(/<\/span><span class="chip/g,(m,o)=>`</span>${arrowSvg}<span class="chip`);
$$('svg',chain).forEach((s,k)=>s.style.setProperty('--i',k*2+1));
watch(chain);
$$('#terms [data-reveal]').forEach(watch);
const cnt=$('[data-count]');
cnt.closest('.stat').addEventListener('reveal',()=>{ if(reduce) return; const end=+cnt.dataset.count, t0=performance.now(); const f=n=>{const k=Math.min((n-t0)/1200,1);cnt.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);}; requestAnimationFrame(f); });

/* ---------- курсор «Открыть» (только мышь) ---------- */
if(matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce){
  root.classList.add('has-cur');
  const cur=$('#cur'), ct=$('#curtxt'); let x=-200,y=-200,tx=-200,ty=-200;
  addEventListener('mousemove',e=>{ tx=e.clientX; ty=e.clientY;
    const z=e.target.closest('[data-cur]'), fd=e.target.closest('.fd');
    const on=z && !(fd && fd.classList.contains('on')) && !e.target.closest('.pop') && ov.hidden;
    if(on) ct.textContent=z.dataset.cur; cur.classList.toggle('show',!!on);
  },{passive:true});
  document.addEventListener('mouseleave',()=>cur.classList.remove('show'));
  (function loop(){ x+=(tx-x)*.22; y+=(ty-y)*.22; cur.style.transform=`translate3d(${x}px,${y}px,0)`; requestAnimationFrame(loop); })();
}

/* ---------- прочие появления ---------- */
$$('[data-reveal]').forEach(el=>{ if(!el.classList.contains('in')) watch(el); });
}
