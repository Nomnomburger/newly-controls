/* Newly components: plain functions that return markup, plus one set of delegated behaviours. */
const NW=(()=>{
const IC=window.NW_ICONS;
/* Images load from beside this file, whichever page uses it. */
const IMG=new URL('img/',document.currentScript?.src||location.href).href;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid=0;const id=p=>p+(++uid);
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild;};
const emit=(n,v)=>n.dispatchEvent(new CustomEvent('nw',{bubbles:true,detail:v}));
const a=(o)=>Object.entries(o).filter(([,v])=>v!==undefined&&v!==false&&v!==null).map(([k,v])=>v===true?` ${k}`:` ${k}="${esc(v)}"`).join('');

/* Icons */
const I=(n,s,c='')=>{const d=IC[n];if(!d)return '';return `<svg class="ic${d[0]===256?'':' ln'} ${c}" viewBox="0 0 ${d[0]} ${d[1]}" aria-hidden="true"${s?` style="--i:${s}px"`:''}>${d[2]}</svg>`;};
const LOGO={d:['M13.841 2.863C13.841 3.653 14.482 4.294 15.272 4.294H16.705C17.495 4.294 18.136 4.935 18.136 5.726V12.408C18.136 13.199 17.495 13.840 16.705 13.840H14.795C14.005 13.840 13.364 13.199 13.364 12.408V6.203C13.364 5.413 12.723 4.772 11.932 4.772H6.204C5.413 4.772 4.772 5.413 4.772 6.203V12.408C4.772 13.199 4.131 13.840 3.340 13.840H1.431C0.640 13.840 0 13.199 0 12.408V5.726C0 4.936 0.640 4.295 1.431 4.295H2.863C3.654 4.295 4.295 3.654 4.295 2.863V1.431C4.295 0.640 4.936 0 5.726 0H12.409C13.199 0 13.840 0.640 13.840 1.431V2.863H13.841Z','M7.398 7.680C8.057 7.680 8.591 8.562 8.591 9.649C8.591 9.672 8.591 9.695 8.590 9.718C8.585 9.954 8.381 10.127 8.145 10.127H6.651C6.415 10.127 6.210 9.953 6.205 9.718C6.205 9.695 6.205 9.672 6.205 9.649C6.205 8.562 6.739 7.680 7.398 7.680Z','M10.737 7.680C11.396 7.680 11.930 8.562 11.930 9.649C11.930 9.672 11.930 9.695 11.929 9.718C11.924 9.954 11.720 10.127 11.484 10.127H9.990C9.753 10.127 9.549 9.953 9.544 9.718C9.544 9.695 9.543 9.672 9.543 9.649C9.543 8.562 10.078 7.680 10.737 7.680Z']};
const Logo=(w=18.14,tone='pink',c='')=>{const g=id('lg');const h=w*13.84/18.137;const f=tone==='pink'?`url(#${g})`:'currentColor';return `<svg class="${c}" width="${w}" height="${h.toFixed(2)}" viewBox="0 0 18.137 13.84" role="img" aria-label="Newly"${tone==='pink'?'':` style="color:${tone==='ink'?'light-dark(#1a1a1a,#fff)':tone}"`}>${tone==='pink'?`<defs><linearGradient id="${g}" x1="0" x2="0" y1="0" y2="13.84" gradientUnits="userSpaceOnUse"><stop stop-color="#D818F1"/><stop offset="1" stop-color="#FF89F3"/></linearGradient></defs>`:''}<g fill="${f}">${LOGO.d.map(d=>`<path d="${d}"/>`).join('')}</g></svg>`;};

/* Buttons */
const Button=({label,variant='outline',size='md',icon,trail,full,disabled,loading,state,cls='',attrs={}}={})=>`<button type="button" class="btn ${variant}${size==='md'?'':' '+size}${full?' full':''}${state?' is-'+state:''} ${cls}"${a({disabled,'aria-busy':loading?'true':undefined,...attrs})}>${loading?`<span class="lead">${I('CircleNotch',0,'spin')}</span>`:icon?`<span class="lead">${I(icon)}</span>`:''}<span class="tx">${esc(label)}</span>${trail?`<span class="trail">${I(trail)}</span>`:''}</button>`;
const IconButton=({icon,label,variant='outline',size='md',round,pressed,disabled,state,kbd,cls='',attrs={}}={})=>`<button type="button" class="ib ${variant}${size==='md'?'':' '+size}${round?' round':''}${state?' is-'+state:''} ${cls}" aria-label="${esc(label)}"${a({disabled,'aria-pressed':pressed===undefined?undefined:String(pressed),'data-tip':label,'data-kbd':kbd,...attrs})}>${I(icon)}</button>`;
const Copy=(text,{bare}={})=>bare?`<button type="button" class="ib ghost sm muted" aria-label="Copy" data-copy="${esc(text)}"><span class="swap">${I('Copy')}${I('Check')}</span></button>`:`<span class="copyf"><span>${esc(text)}</span><button type="button" class="ib ghost sm muted" aria-label="Copy" data-copy="${esc(text)}"><span class="swap">${I('Copy')}${I('Check')}</span></button></span>`;
const Chip=({label,icon,img,state,pressed,disabled,attrs={}}={})=>`<button type="button" class="chip${label?'':' sq'}${state?' is-'+state:''}"${a({disabled,'aria-pressed':pressed===undefined?undefined:String(pressed),'aria-label':label?undefined:'More starting points',...attrs})}>${img?`<img src="${IMG}${img}.webp" alt="" class="${img==='github'?'gh':''}"${img==='lovable'?' style="width:14px;height:14px"':''}>`:icon?I(icon):''}${label?esc(label):''}</button>`;
const Pill=({label,n,icon,on,attrs={}}={})=>`<button type="button" class="pill${on?' on':''}"${a(attrs)}>${icon?I(icon):''}${esc(label)}${n!==undefined?`<span class="n">${n}</span>`:''}</button>`;
const PillX=(label)=>`<span class="pill rm">${esc(label)}<button type="button" aria-label="Remove ${esc(label)}" data-rm>${I('X',10)}</button></span>`;
const Trigger=({label,icon,caret=true,size=14,state,disabled,attrs={}}={})=>`<button type="button" class="trig${state?' is-'+state:''}"${a({disabled,...(caret?{'aria-haspopup':'menu','aria-expanded':'false'}:{}),...attrs})}>${icon?I(icon,size):''}<span>${esc(label)}</span>${caret?I('CaretDown',12,'car'):''}</button>`;

/* Segmented controls */
const Seg=({kind='',items,value,label,disabled,attrs={},style=''}={})=>`<div class="seg ${kind} still" role="radiogroup" aria-label="${esc(label)}"${a({'data-value':value,'aria-disabled':disabled?'true':undefined,...attrs})}${style?` style="${style}"`:''}><span class="th"></span>${items.map(it=>{const[v,l,ic,n]=it;return `<button type="button" role="radio" data-v="${v}" aria-checked="${v===value}" tabindex="${v===value?0:-1}"${ic?` aria-label="${esc(l)}"`:''}${it[4]?' disabled':''}${disabled?' disabled':''}>${ic?I(ic):''}${ic&&/text/.test(kind)?'':`<span class="lb">${esc(l)}</span>`}${n!==undefined&&n!==null?`<span class="n">${n}</span>`:''}</button>`;}).join('')}</div>`;
const MODES=[['build','Build','Hammer'],['plan','Plan','LightbulbFilament'],['ask','Ask','Question']];
const Mode=(value='build',attrs={})=>Seg({kind:'modes',items:MODES,value,label:'Mode',attrs});
const PLAT=[['ios','iOS','AppleLogo'],['android','Android','AndroidLogo'],['web','Web','GlobeSimple']];
const Platform=(value='ios',n=2,attrs={})=>Seg({kind:'i60',items:PLAT.slice(0,n),value,label:'Platform',attrs});
const EFF=[['low','Low','CaretCircleDown'],['medium','Medium','Circle'],['high','High','CaretCircleUp'],['max','Max','CaretCircleDoubleUp']];
const Effort=(value='medium',attrs={},style='')=>Seg({kind:'i60 fit',items:EFF,value,label:'Effort',attrs,style});
const TextSeg=(items,value,label,{size,disabled,attrs}={})=>Seg({kind:'text'+(size==='sm'?' sm':''),items:items.map(i=>Array.isArray(i)?i:[i,i]),value,label,disabled,attrs}).replace(/<span class="lb">/g,'<span class="lb" style="opacity:1;width:auto">');

const Toggle=({on,disabled,state,label='Toggle',attrs={}}={})=>`<button type="button" class="tg${state?' is-'+state:''}" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}"${a({disabled,...attrs})}><i></i></button>`;
const Check=({on,disabled,state,label,radio,size,attrs={}}={})=>`<button type="button" class="ck${radio?' rd':''}${size==='sm'?' sm':''}${state?' is-'+state:''}" role="${radio?'radio':'checkbox'}" aria-checked="${on==='mixed'?'mixed':!!on}" aria-label="${esc(label||'Select')}"${a({disabled,...attrs})}>${radio?'':I(on==='mixed'?'Minus':'Check')}</button>`;

/* Menus */
const MI=(it,i)=>{
  if(it==='-')return '<div class="mdiv" role="separator"></div>';
  if(it.cap)return `<div class="mcap${i?' b':''}">${esc(it.cap)}</div>`;
  if(it.html)return it.html;
  const role=it.kind==='check'?'menuitemcheckbox':it.kind==='radio'?'menuitemradio':'menuitem';
  return `<button type="button" class="mi${it.sub?' top':''}${it.danger?' danger':''}${it.tint?' tint':''}${it.state?' is-'+it.state:''}" role="${role}" tabindex="-1" data-v="${esc(it.v??it.label)}"${a({'aria-checked':it.kind?String(!!it.on):undefined,'aria-disabled':it.disabled?'true':undefined,'aria-haspopup':it.menu?'menu':undefined,'data-sub':it.menu?i:undefined})}>${it.kind==='check'?`<span class="ck sm" aria-checked="${!!it.on}">${I('Check')}</span>`:it.icon?I(it.icon):it.raw||''}<span class="g"><span>${esc(it.label)}${it.link?`<span class="lk">${I('Plus')}LINK</span>`:''}</span>${it.sub?`<small>${esc(it.sub)}</small>`:''}</span>${it.menu?`<span class="end">${I('CaretRight')}</span>`:it.kind==='radio'?`<span class="end">${it.on?I('Check'):''}</span>`:it.kb?`<span class="end kb">${esc(it.kb)}</span>`:it.n!==undefined?`<span class="end kb">${it.n}</span>`:''}</button>`;};
const Menu=(items,{w,label='Menu',held,style='',role='menu'}={})=>`<div class="menu" role="${role}" aria-label="${esc(label)}"${held?' data-held':''} style="${w?`width:${typeof w==='number'?w+'px':w};`:''}${style}">${items.map(MI).join('')}</div>`;

const layer=()=>$('#layer');const stack=[];
const place=(n,r,{align='start',side='bottom',gap=6}={})=>{const w=n.offsetWidth,h=n.offsetHeight,W=innerWidth,H=innerHeight;let x,y;
  if(side==='right'){x=r.right+gap;if(x+w>W-8)x=r.left-w-gap;if(x<8)x=Math.max(8,Math.min(r.left+16,W-w-8));y=r.top-4;}
  else{x=align==='end'?r.right-w:align==='center'?r.left+r.width/2-w/2:r.left;const below=H-r.bottom-gap-8,above=r.top-gap-8;const up=side==='top'?above>=h||above>below:below<h&&above>below;y=up?r.top-gap-h:r.bottom+gap;n.style.setProperty('--dy',up?'4px':'-4px');}
  n.style.left=Math.max(8,Math.min(x,W-w-8))+'px';n.style.top=Math.max(8,Math.min(y,H-h-8))+'px';};
const closeFrom=(i,focus)=>{while(stack.length>i){const s=stack.pop();s.anchor?.setAttribute('aria-expanded','false');s.onClose?.();s.n.classList.add('bye');setTimeout(()=>s.n.remove(),reduce()?0:110);if(focus&&stack.length===i)s.anchor?.focus({preventScroll:true});}};
const closeAll=f=>closeFrom(0,f);
function pop(anchor,html,o={}){const depth=o.depth??0;const same=stack[depth]&&stack[depth].anchor===anchor;closeFrom(depth);if(same&&!o.keep)return null;
  const n=el(html);n.classList.add('pop');n.removeAttribute('data-held');layer().append(n);if(o.matchW)n.style.width=Math.max(anchor.offsetWidth,o.minW||0)+'px';
  place(n,(o.at||anchor).getBoundingClientRect(),o);anchor.setAttribute('aria-expanded','true');segs(n);const ar=anchor.getBoundingClientRect();stack.push({n,anchor,ax:ar.left,ay:ar.top,onClose:o.onClose});o.onOpen?.(n);
  if(o.focus!==false){const f=$('input',n)||$('[aria-checked=true].mi',n)||$('.mi:not([aria-disabled=true])',n);f?.focus({preventScroll:true});f?.scrollIntoView?.({block:'nearest'});}
  return n;}
function openMenu(anchor,items,o={}){const depth=o.depth??0;
  const n=pop(anchor,Menu(items,o),{...o,depth});if(!n)return;
  const sub=b=>{const it=items[+b.dataset.sub];if(!it?.menu||b.getAttribute('aria-expanded')==='true')return;openMenu(b,typeof it.menu==='function'?it.menu():it.menu,{depth:depth+1,side:'right',gap:8,w:it.mw||200,focus:false,onPick:(v,x,m)=>{const r=it.onPick?it.onPick(v,x):o.onPick?.(v,x,m);if(r!==true)closeAll(true);return r;}});};
  n.addEventListener('click',e=>{const b=e.target.closest('.mi');if(!b||b.getAttribute('aria-disabled')==='true')return;if(b.dataset.sub!==undefined){sub(b);$('.mi',stack[depth+1]?.n||n)?.focus();return;}
    const it=items.filter(x=>x!=='-').find(x=>String(x.v??x.label)===b.dataset.v);const keep=o.onPick?.(b.dataset.v,it,n);if(it?.kind==='check'){it.on=!it.on;b.setAttribute('aria-checked',it.on);$('.ck',b).setAttribute('aria-checked',it.on);return;}if(keep!==true)closeFrom(0,true);});
  n.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const b=e.target.closest('.mi');if(!b||!n.contains(b))return;if(b.dataset.sub!==undefined)sub(b);else if(stack.length>depth+1)closeFrom(depth+1);if(!$('input',n))b.focus({preventScroll:true});});
  n.addEventListener('keydown',e=>{const L=$$('.mi:not([aria-disabled=true])',n),i=L.indexOf(document.activeElement);const go=k=>{e.preventDefault();e.stopPropagation();L[(k+L.length)%L.length]?.focus();};
    if(e.target.closest('.seg'))return;
    if(e.key==='ArrowDown')go(i+1);else if(e.key==='ArrowUp')go(i<0?L.length-1:i-1);else if(e.key==='Home'&&!e.target.matches('input'))go(0);else if(e.key==='End'&&!e.target.matches('input'))go(L.length-1);
    else if(e.key==='ArrowRight'&&document.activeElement.dataset.sub!==undefined){e.preventDefault();sub(document.activeElement);$('.mi',stack[depth+1]?.n)?.focus();}
    else if((e.key==='ArrowLeft'||e.key==='Escape')&&depth){e.preventDefault();e.stopPropagation();closeFrom(depth,true);}
    else if(e.key==='Tab'){e.preventDefault();closeAll(true);}
    else if(e.key.length===1&&!e.metaKey&&!e.ctrlKey&&e.key!==' '&&!e.target.matches('input')){const m=L.slice(i+1).concat(L).find(b=>b.textContent.trim().toLowerCase().startsWith(e.key.toLowerCase()));m?.focus();}});
  return n;}
document.addEventListener('pointerdown',e=>{if(stack.length&&!e.target.closest('#layer')&&!stack.some(s=>s.anchor?.contains(e.target)))closeAll();});
addEventListener('scroll',e=>{if(!stack.length||e.target.closest?.('#layer'))return;const{anchor,ax,ay}=stack[0],r=anchor.getBoundingClientRect();if(!anchor.isConnected||Math.abs(r.left-ax)>2||Math.abs(r.top-ay)>2)closeAll();},{capture:true,passive:true});
addEventListener('resize',()=>closeAll());

const Select=({value,options,variant='outline',size='md',disabled,error,placeholder,icon,attrs={},w}={})=>{const o=options.map(x=>typeof x==='string'?{v:x,label:x}:x);const c=o.find(x=>x.v===value);return `<button type="button" class="sel ${variant}${size==='md'?'':' '+size}${error?' err':''}${c?'':' ph'}" aria-haspopup="listbox" aria-expanded="false"${a({disabled,'data-sel':JSON.stringify(o),'data-value':value,'data-icon':icon,...attrs})}${w?` style="min-width:0;width:${w}px"`:''}><span class="v">${icon||c?.icon?I(icon||c.icon):''}<span>${esc(c?.label||placeholder)}</span></span>${I('CaretDown',0,'car')}</button>`;};

/* Fields */
const Input=({value='',placeholder='',icon,pre,size='md',state,disabled,ro,clear,type='text',attrs={},after=''}={})=>`<div class="inp${size==='sm'?' sm':''}${state==='hover'?' is-hover':state==='focus'?' is-on':state==='bad'?' bad':''}${disabled?' off':''}${ro?' ro':''}">${icon?I(icon):''}${pre?`<span class="pre">${esc(pre)}</span>`:''}<input id="${id('in')}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="off" spellcheck="false"${a({disabled,readonly:ro,...attrs})}>${after}${clear?`<button type="button" class="ib ghost xs muted x" aria-label="Clear" data-clear hidden>${I('X')}</button>`:''}</div>`;
const Field=({label,hint,msg,tone,body,opt}={})=>`<div class="fld${tone?' '+tone:''}"><span class="lab"><span>${esc(label)}</span>${opt?`<span>${esc(opt)}</span>`:''}</span>${body}${msg?`<span class="msg">${I(tone==='ok'?'CheckCircle':tone==='bad'?'WarningCircle':'Info')}<span>${esc(msg)}</span></span>`:hint||''}</div>`;

/* People */
const Avatar=({name,size=28,img,dot,square}={})=>{const ini=(name||'').split(' ').map(w=>w[0]).slice(0,2).join('');const s=`<span class="av" style="width:${size}px;height:${size}px;font-size:${Math.round(size*.38)}px${square?`;border-radius:${size*.28}px`:''}" ${name?`role="img" aria-label="${esc(name)}"`:'aria-hidden="true"'}>${img?`<img src="${IMG}${img}.webp" alt="">`:ini?esc(ini):I('User',size*.5)}</span>`;return dot?`<span class="avw">${s}<span class="dot ${dot}"></span></span>`:s;};

/* Glow: Figma's gradient matrix, inverted into an SVG paint */
const GLOW={bar:[[-.316,-.286,1.174],[.635,-.07,.184],.8],mini:[[.023,-.378,1.008],[.843,.002,.076],.8],tray:[[0,-.528,1.028],[.757,0,.119],1]};
const Glow=(k='bar',c='')=>{const[[a1,b1,e1],[c1,d1,f1],stop]=GLOW[k];const D=a1*d1-b1*c1;const A=d1/D,B=-b1/D,C=-c1/D,E=a1/D;const X=-(A*e1+B*f1),Y=-(C*e1+E*f1);const g=id('gl');return `<svg class="glow ${c}" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="${g}" cx=".5" cy=".5" r=".5" gradientUnits="userSpaceOnUse" gradientTransform="matrix(${[A,C,B,E,X,Y].map(v=>v.toFixed(4)).join(' ')})"><stop stop-color="currentColor"/><stop offset="${stop}" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><rect width="1" height="1" fill="url(#${g})"/></svg>`;};

/* Dots: the 29-step progress from the feature cards */
const Dots=(pct,{tone,think,n=29}={})=>`<div class="dots${think?' think':''}"${tone?` style="--pc:var(--${tone})"`:''} role="progressbar" aria-label="Progress"${think?'':` aria-valuenow="${pct}"`} aria-valuemin="0" aria-valuemax="100">${Array.from({length:n},(_,i)=>`<i${!think&&i<Math.round(n*pct/100)?' class="on"':''} style="--d:${i}"></i>`).join('')}</div>`;
const setDots=(root,pct)=>{const L=$$('.dots i',root);L.forEach((d,i)=>d.classList.toggle('on',i<Math.round(L.length*pct/100)));};

/* Segmented layout: widths are computed so the thumb and the labels move together */
const segLayout=(s,anim)=>{const bs=$$('button',s),th=$('.th',s);if(!s.offsetParent)return;const on=bs.find(b=>b.getAttribute('aria-checked')==='true')||bs[0];
  if(!anim)s.classList.add('still');else s.classList.remove('still');
  if(s.matches('.text,.labels')){th.style.width=on.offsetWidth+'px';th.style.transform=`translateX(${on.offsetLeft}px)`;}
  else{const lb=$('.lb',on);const r=document.createRange();lb.style.width='auto';r.selectNodeContents(lb);const lw=Math.ceil(r.getBoundingClientRect().width/(s.getBoundingClientRect().width/s.offsetWidth||1));const aw=10+16+10+lw+10;const fit=s.matches('.fit')&&s.parentElement.matches('.menu')||s.dataset.w;const total=s.dataset.w?+s.dataset.w:s.parentElement.matches('.menu')?s.clientWidth:0;const iw=fit?(total-aw)/(bs.length-1):34;
    bs.forEach(b=>{b.style.width=(b===on?aw:iw)+'px';if(b!==on)$('.lb',b).style.width='0';});th.style.width=aw+'px';th.style.transform=`translateX(${iw*bs.indexOf(on)}px)`;}
  if(!anim)requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.remove('still')));};
const segRO=new ResizeObserver(es=>es.forEach(e=>{if(!e.target._w||Math.abs(e.target._w-e.contentRect.width)>.5&&e.target._idle!==false){e.target._w=e.contentRect.width;if(!e.target._moving)segLayout(e.target,false);}}));
const segs=r=>$$('.seg',r).forEach(s=>{segLayout(s,false);segRO.observe(s);});
const segSet=(s,v,quiet)=>{if(!s||s.dataset.value===v)return;s.dataset.value=v;$$('button',s).forEach(b=>{const on=b.dataset.v===v;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1;});s._moving=true;clearTimeout(s._t);s._t=setTimeout(()=>s._moving=false,500);segLayout(s,true);if(!quiet)emit(s,{value:v});};

/* Tooltip */
let tipN,tipT,tipWarm=0;const hideTip=()=>{clearTimeout(tipT);if(tipN){tipN.remove();tipN=null;tipWarm=Date.now();}};
const showTip=t=>{hideTip();const n=el(`<div class="tip pop" role="tooltip"><span></span>${t.dataset.kbd?`<kbd>${esc(t.dataset.kbd)}</kbd>`:''}</div>`);n.firstElementChild.textContent=t.dataset.tip;layer().append(n);place(n,t.getBoundingClientRect(),{align:'center',side:'top',gap:7});tipN=n;};
document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const t=e.target.closest?.('[data-tip]');if(t===document._tip)return;document._tip=t;hideTip();if(t&&t.getAttribute('aria-expanded')!=='true'){const d=t.dataset.delay!==undefined?+t.dataset.delay:Date.now()-tipWarm<350?0:420;tipT=setTimeout(()=>t.isConnected&&showTip(t),d);}});
document.addEventListener('focusin',e=>{const t=e.target.closest?.('[data-tip]');if(t&&t.matches(':focus-visible'))showTip(t);});
document.addEventListener('focusout',hideTip);document.addEventListener('pointerdown',hideTip);addEventListener('scroll',hideTip,{capture:true,passive:true});

/* Toasts */
const TONE={ok:['g','CheckCircle'],info:['b','Info'],warn:['y','Warning'],error:['r','WarningCircle'],plain:['','Check']};
const toast=({tone='plain',title,body,action,onAction,icon,ms=5000})=>{const w=$('#toasts');const n=el(`<div class="toast" role="${tone==='error'?'alert':'status'}"><span class="tile ${TONE[tone][0]}">${I(icon||TONE[tone][1])}</span><div><span class="t1"></span>${body?'<small></small>':''}</div>${action?Button({label:action,size:'sm',attrs:{'data-act':1}}):''}${IconButton({icon:'X',label:'Dismiss',variant:'ghost',size:'sm',cls:'muted',attrs:{'data-tip':null}})}</div>`);
  $('.t1',n).textContent=title;if(body)$('small',n).textContent=body;const bye=()=>{if(n._b)return;n._b=1;n.style.maxHeight=n.offsetHeight+'px';n.offsetHeight;n.classList.add('bye');n.style.maxHeight='0';n.style.marginTop='0';setTimeout(()=>n.remove(),reduce()?0:230);};
  let t,left=ms,st;const go=()=>{st=Date.now();t=setTimeout(bye,left);},hold=()=>{clearTimeout(t);left-=Date.now()-st;};n.addEventListener('pointerenter',hold);n.addEventListener('pointerleave',go);n.addEventListener('focusin',hold);
  n.addEventListener('click',e=>{if(e.target.closest('[data-act]')){onAction?.();bye();}else if(e.target.closest('.ib'))bye();});w.append(n);while(w.children.length>3&&w.firstElementChild!==n)w.firstElementChild.remove();go();return bye;};

/* Modal and drawer: a small layer stack, so Escape closes only the top one */
const layers=[];
const trap=(n,e)=>{if(e.key!=='Tab')return;const f=$$('button:not(:disabled),input:not(:disabled),textarea,a[href],[tabindex="0"]',n).filter(x=>x.offsetParent);if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}};
const closeTop=()=>{const l=layers.pop();if(!l)return;closeAll();layers.at(-1)?.box.classList.remove('under');l.w.classList.add('bye');l.s.classList.add('bye');setTimeout(()=>{l.w.remove();l.s.remove();},reduce()?0:220);if(!layers.length)document.documentElement.style.overflow='';l.back?.focus({preventScroll:true});l.onClose?.();};
const openLayer=(html,{drawer,onClose}={})=>{closeAll();const s=el('<div class="scrim"></div>');const w=drawer?el(html):el(`<div class="modal-w">${html}</div>`);const box=drawer?w:w.firstElementChild;const back=document.activeElement;layers.at(-1)?.box.classList.add('under');document.documentElement.style.overflow='hidden';$('#over').append(s,w);segs(w);layers.push({s,w,box,back,onClose});
  s.addEventListener('click',closeTop);if(!drawer)w.addEventListener('pointerdown',e=>{if(e.target===w)closeTop();});w.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeTop();});w.addEventListener('keydown',e=>trap(box,e));
  ($('[autofocus]',box)||$('input',box)||$('[data-first]',box)||$('button',box))?.focus({preventScroll:true});return box;};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(stack.length){closeAll(true);e.stopPropagation();}else if(layers.length)closeTop();hideTip();});

/* Copy */
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);b?.classList.add('did');clearTimeout(b?._c);if(b)b._c=setTimeout(()=>b.classList.remove('did'),1800);return true;}catch{toast({tone:'error',title:'Couldn’t copy',body:'This browser blocked clipboard access.'});return false;}};

/* Delegated behaviours */
document.addEventListener('click',e=>{const t=e.target;let b;
  if(b=t.closest('.seg button')){segSet(b.closest('.seg'),b.dataset.v);return;}
  if(b=t.closest('.tg')){const v=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',v);emit(b,{value:v});return;}
  if((b=t.closest('button.ck:not(.mi .ck)'))||(b=t.closest('.ckl')&&$('.ck:not(:disabled)',t.closest('.ckl')))){if(b.matches('.rd')){$$('.ck.rd',b.closest('[role=radiogroup]')||document.createElement('i')).forEach(x=>x.setAttribute('aria-checked',x===b));b.setAttribute('aria-checked','true');emit(b,{value:true});}else{const v=b.getAttribute('aria-checked')!=='true';b.innerHTML=I('Check');b.offsetWidth;b.setAttribute('aria-checked',v);emit(b,{value:v});}return;}
  if(b=t.closest('[data-copy]')){copy(b.dataset.copy,b);return;}
  if(b=t.closest('.sel')){const o=JSON.parse(b.dataset.sel);openMenu(b,o.map(x=>({...x,kind:'radio',on:x.v===b.dataset.value})),{matchW:true,minW:140,role:'listbox',label:'Options',onPick:v=>{const x=o.find(y=>y.v===v);b.dataset.value=v;b.classList.remove('ph','err');$('.v',b).innerHTML=(b.dataset.icon||x.icon?I(b.dataset.icon||x.icon):'')+`<span>${esc(x.label)}</span>`;emit(b,{value:v});}});return;}
  if(b=t.closest('[data-clear]')){const i=$('input',b.parentElement);i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));i.focus();return;}
  if(b=t.closest('.menu[data-held] .mi:not([aria-disabled=true])')){const m=b.closest('.menu');if(b.getAttribute('role')==='menuitemradio'){$$('.mi[role=menuitemradio]',m).forEach(x=>{x.setAttribute('aria-checked',x===b);$('.end',x).innerHTML=x===b?I('Check'):'';});}else if(b.getAttribute('role')==='menuitemcheckbox'){const v=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',v);$('.ck',b).setAttribute('aria-checked',v);}return;}
  if(b=t.closest('.tabs button')){tabSet(b);return;}
  if(b=t.closest('[data-fold]')){const f=document.getElementById(b.dataset.fold);const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);f.classList.toggle('open',o);return;}
});
document.addEventListener('input',e=>{const x=e.target.parentElement&&$('[data-clear]',e.target.parentElement);if(x)x.hidden=!e.target.value;});
document.addEventListener('keydown',e=>{const s=e.target.closest?.('.seg');if(s&&/^(Arrow|Home|End)/.test(e.key)){const b=$$('button:not(:disabled)',s),i=b.indexOf(e.target.closest('button'));const n=e.key==='Home'?0:e.key==='End'?b.length-1:(i+(/Right|Down/.test(e.key)?1:-1)+b.length)%b.length;e.preventDefault();e.stopPropagation();b[n].focus();segSet(s,b[n].dataset.v);}
  const t=e.target.closest?.('.tabs');if(t&&/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)){const b=$$('button:not(:disabled)',t),i=b.indexOf(e.target);const n=e.key==='Home'?0:e.key==='End'?b.length-1:(i+(e.key==='ArrowRight'?1:-1)+b.length)%b.length;e.preventDefault();b[n].focus();tabSet(b[n]);}
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&e.target.matches?.('.sel,[aria-haspopup=menu]:not(.mi)')){e.preventDefault();e.target.click();}});

/* Tabs */
const Tabs=({items,value,size,label='Sections',attrs={}}={})=>`<div class="tabs${size==='sm'?' sm':''}" role="tablist" aria-label="${esc(label)}"${a(attrs)}>${items.map(([v,l,n,off])=>`<button type="button" role="tab" data-v="${v}" aria-selected="${v===value}" tabindex="${v===value?0:-1}"${off?' disabled':''}>${esc(l)}${n!==undefined&&n!==null?`<span class="n">${n}</span>`:''}</button>`).join('')}<span class="ul"></span></div>`;
const tabLine=t=>{const b=$('[aria-selected=true]',t),u=$('.ul',t);if(!b||!t.offsetParent)return;u.style.width=b.offsetWidth+'px';u.style.transform=`translateX(${b.offsetLeft}px)`;};
const tabSet=b=>{const t=b.closest('.tabs');$$('button',t).forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1;});tabLine(t);b.scrollIntoView({block:'nearest',inline:'nearest'});emit(t,{value:b.dataset.v});};

const ready=r=>{segs(r);$$('.tabs',r).forEach(tabLine);};
addEventListener('resize',()=>$$('.tabs').forEach(tabLine));document.fonts?.ready.then(()=>ready(document));
return {IMG,I,Logo,esc,id,el,$,$$,a,emit,reduce,Button,IconButton,Copy,Chip,Pill,PillX,Trigger,Seg,Mode,MODES,Platform,Effort,TextSeg,Toggle,Check,Menu,pop,openMenu,closeAll,Select,Input,Field,Avatar,Glow,Dots,setDots,segs,segSet,toast,openLayer,closeTop,copy,Tabs,tabSet,tabLine,ready,place};
})();
