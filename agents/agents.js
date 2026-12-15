(()=>{
const {$,$$,I,Logo,esc,reduce,Button,IconButton,Seg,MODES,TextSeg,Glow,copy,ready,bars}=NW;
const HOME='https://nomnomburger.github.io/newly-controls/agents/';
const ABOUT={plan:'How a screen is put together',build:'The code for every control',ask:'Values, icons, states and fixes'};
const root=document.documentElement;

/* ---------- Theme, shared with the controls page ---------- */
let pref='auto';try{pref=localStorage.getItem('newly-theme')||'auto';}catch{}
const theme=v=>{if(v==='auto')delete root.dataset.theme;else root.dataset.theme=v;try{v==='auto'?localStorage.removeItem('newly-theme'):localStorage.setItem('newly-theme',v);}catch{}};
theme(pref);$('#theme').innerHTML=TextSeg([['auto','Auto'],['light','Light'],['dark','Dark']],pref,'Theme');
$('#theme').addEventListener('nw',e=>theme(e.detail.value));

/* ---------- Hand it over ---------- */
const ASKING=`Design and build this in Newly’s style. Read these first and follow them:
${HOME}plan.md
${HOME}build.md
${HOME}ask.md
Before you write code, fill in the five lines at the end of plan.md and show them to me.`;
$('#hand').innerHTML=`<div class="hand"><pre>${esc(ASKING)}</pre>${Button({label:'Copy prompt',icon:'Copy',variant:'primary',attrs:{'data-prompt':1}})}</div>`;
const flash=async(b,text)=>{if(!await copy(text))return;const l=$('.lead',b),t=$('.tx',b),was=b._was||=t.textContent;b.style.minWidth=b.offsetWidth+'px';l.innerHTML=I('Check');t.textContent='Copied';clearTimeout(b._t);b._t=setTimeout(()=>{l.innerHTML=I('Copy');t.textContent=was;},1800);};

/* ---------- Markdown: only what these three files use ---------- */
const slug=s=>s.toLowerCase().replace(/[^\w\s-]/g,'').trim().replace(/\s+/g,'-');
const tint=(code,lang)=>{const R=lang==='css'?/(\/\*[\s\S]*?\*\/)|("[^"\n]*")|(--[\w-]+)/g:lang==='text'?/(?!)/g:lang==='html'?/(<!--[\s\S]*?-->)|("[^"\n]*")|(<\/?[\w-]+|>)/g:/(\/\/ [^\n]*|<!--[\s\S]*?-->)|('(?:[^'\\\n]|\\.)*'|"[^"\n]*")|(\bNW\.\w+|\b(?:const|return|export|function)\b|\b(?:if|for)(?= \())/g;
  let o='',i=0;for(const m of code.matchAll(R)){o+=esc(code.slice(i,m.index))+`<span class="${m[1]?'c':m[2]?'s':'k'}">${esc(m[0])}</span>`;i=m.index+m[0].length;}return o+esc(code.slice(i));};
const inCode=t=>{const c=esc(t);if(/^--[\w-]+$/.test(t)&&CSS.supports('color',getComputedStyle(root).getPropertyValue(t).trim()||'x'))return `<code><span class="chipc" style="background:var(${t})"></span>${c}</code>`;if(/^[A-Z][a-z]\w+$/.test(t)&&window.NW_ICONS[t])return `<code>${I(t)}${c}</code>`;return `<code>${c}</code>`;};
const curl=t=>t.replace(/(^|[\s(*])"/g,'$1“').replace(/"/g,'”').replace(/(\w)'/g,'$1’');
const inline=t=>t.split(/(`[^`]+`)/).map(p=>p[0]==='`'&&p.length>1?inCode(p.slice(1,-1)):esc(curl(p)).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,l,h)=>{const d=h.match(/^(plan|build|ask)\.md$/);return d?`<a href="#${d[1]}">${l}</a>`:h[0]==='#'?`<a href="#${cur}/${h.slice(1)}">${l}</a>`:`<a href="${h}">${l}</a>`;})).join('');
const cells=l=>l.slice(1,l.lastIndexOf('|')).split('|').map(c=>inline(c.trim()));
const parse=src=>{const L=src.split('\n'),out=[],codes=[];let i=0;const seen={};
  while(i<L.length){const l=L[i];let m;
    if(!l.trim()){i++;continue;}
    if(m=l.match(/^```(\w*) ?(.*)$/)){const b=[];i++;while(L[i]!=='```')b.push(L[i++]);i++;codes.push({lang:m[1],how:m[2].split(' ').filter(Boolean),code:b.join('\n')});out.push(`<div class="ex" data-code="${codes.length-1}"></div>`);continue;}
    if(m=l.match(/^(#{1,3}) (.*)$/)){i++;if(m[1].length===1)continue;let s=slug(m[2]);if(seen[s])s+='-'+(++seen[s]);else seen[s]=1;out.push(`<h${m[1].length} id="${s}" tabindex="-1">${inline(m[2])}</h${m[1].length}>`);continue;}
    if(l[0]==='|'){const r=[];while(L[i]?.[0]==='|')r.push(L[i++]);out.push(`<div class="tw"><table><thead><tr>${cells(r[0]).map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${r.slice(2).map(x=>`<tr>${cells(x).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);continue;}
    if(m=l.match(/^(-|\d+\.) /)){const tag=m[1]==='-'?'ul':'ol',r=[];while(/^(-|\d+\.) /.test(L[i]||''))r.push(L[i++].replace(/^(-|\d+\.) /,''));out.push(`<${tag}>${r.map(x=>`<li>${inline(x)}</li>`).join('')}</${tag}>`);continue;}
    const p=[];while(L[i]?.trim()&&!/^(```|#|\||- |\d+\. )/.test(L[i]))p.push(L[i++]);
    const t=p.join(' ');out.push(/^(`\w+`, ){20}/.test(t)?`<p class="icl">${t.split(', ').map(inline).join('')}</p>`:`<p>${inline(t)}</p>`);}
  return {html:out.join(''),codes};};

/* ---------- Examples run from the file's own text ---------- */
const show=(n,{lang,how,code})=>{const live=how.includes('live'),run=how.includes('run');let out='';
  if(live&&lang==='css'){$('#ex-css')?.remove();const s=document.createElement('style');s.id='ex-css';s.textContent=code;document.head.append(s);}
  else if(live){let h;try{h=lang==='html'?code:new Function('return ('+code+')')();}catch(e){h=`<p class="err">${esc(e.message)}</p>`;}
    out=how.includes('window')?`<div class="demo window"><div class="fit">${h}</div></div>`:`<div class="demo${how.includes('block')?' block':''}">${h}</div>`;}
  n.innerHTML=`${out}<div class="cd"><pre tabindex="0" role="region" aria-label="Code">${tint(code,lang)}</pre>${IconButton({icon:'Copy',label:'Copy code',variant:'ghost',size:'sm',cls:'muted',attrs:{'data-cc':1}}).replace(/<svg[\s\S]*<\/svg>/,`<span class="swap">${I('Copy')}${I('Check')}</span>`)}</div>${run?`<div class="go">${Button({label:'Run it',icon:'Play',size:'sm',attrs:{'data-run':1}})}<span role="status"></span></div>`:''}`;n._code=code;};
const fit=()=>$$('.demo.window').forEach(o=>{const w=$('.win',o);if(w)$('.fit',o).style.cssText=`width:${parseFloat(w.style.width)||1280}px;zoom:${Math.max(.44,Math.min(1,(o.clientWidth-(innerWidth<760?28:48))/(parseFloat(w.style.width)||1280)))}`;});

/* ---------- Reader ---------- */
const doc=$('#doc'),side=$('#side');const files={};let cur='',heads=[],links=[],lock=0;
const load=async k=>files[k]||=await fetch(k+'.md').then(r=>{if(!r.ok)throw 0;return r.text();});
doc.innerHTML=`<div class="cb read" id="read"><div class="bar">${Glow('bar')}<div class="nm"></div>${Seg({kind:'modes',items:MODES,value:'plan',label:'File',attrs:{'data-doc':1}})}<div class="do">${Button({label:'Copy file',icon:'Copy',attrs:{'data-file':1}})}<a class="ib outline" data-raw data-tip="Open the file" aria-label="Open the file">${I('ArrowSquareOut')}</a></div></div></div><article class="md" id="md"></article>`;
const read=$('#read'),md=$('#md');
const nav=()=>{side.innerHTML=`<a class="mark" href="../">${Logo(19.7)}<span>Newly</span></a><div class="nav"><a class="ni back" href="../"><span class="t">${I('ArrowLeft')}</span>All controls</a></div><div><div class="lb0">${MODES.find(m=>m[0]===cur)[1]}</div><div class="toc">${heads.map(h=>`<a href="#${cur}/${h.id}">${esc(h.textContent)}</a>`).join('')}</div></div>`;links=$$('.toc a',side);};
const mark=i=>{const a=links[i];if(!a||a.getAttribute('aria-current'))return;links.forEach(l=>l===a?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));if(side.scrollWidth>side.clientWidth&&matchMedia('(max-width:1040px)').matches)side.scrollTo({left:a.offsetLeft-60,behavior:reduce()?'instant':'smooth'});else a.scrollIntoView({block:'nearest'});};
const spy=()=>{if(Date.now()<lock||!heads.length)return;let i=-1;heads.forEach((h,j)=>{if(h.getBoundingClientRect().top<=innerHeight*.28)i=j;});if(innerHeight+scrollY>=root.scrollHeight-4)i=heads.length-1;if(i<0)links.forEach(l=>l.removeAttribute('aria-current'));else mark(i);};
const open=async(k,at)=>{if(k!==cur){cur=k;read.dataset.mode=k;NW.segSet($('[data-doc]',read),k,true);$('.nm',read).innerHTML=`${k}.md<span>${ABOUT[k]}</span>`;$('[data-raw]',read).href=k+'.md';let src;try{src=await load(k);}catch{heads=[];md.innerHTML=`<p>This file didn’t load. <a href="${k}.md">Open ${k}.md</a> instead.</p>`;nav();return;}
    if(cur!==k)return;const {html,codes}=parse(src);md.innerHTML=html;$$('[data-code]',md).forEach(n=>show(n,codes[n.dataset.code]));heads=$$(':scope>h2',md);nav();fit();ready(md);bars(md);
    if(!at&&read.getBoundingClientRect().top<=14)scrollTo({top:read.parentElement.getBoundingClientRect().top+scrollY-12,behavior:'instant'});}
  if(at){const t=document.getElementById(at);if(t){lock=Date.now()+900;t.scrollIntoView();t.focus({preventScroll:true});const h=heads.indexOf(t);if(h>=0)mark(h);return;}}spy();};
const route=()=>{const [k,at]=location.hash.slice(1).split('/');open(ABOUT[k]?k:'plan',at);};
addEventListener('hashchange',route);addEventListener('scroll',spy,{passive:true});addEventListener('resize',fit);
side.addEventListener('click',e=>{const a=e.target.closest('.toc a');if(a&&a.hash===location.hash){e.preventDefault();route();}});
document.addEventListener('nw',e=>{if(e.target.matches?.('[data-doc]')&&e.detail.value!==cur)location.hash=e.detail.value;});
document.addEventListener('click',async e=>{let b;
  if(b=e.target.closest('[data-prompt]'))flash(b,ASKING);
  else if(b=e.target.closest('[data-file]'))flash(b,await load(cur));
  else if(b=e.target.closest('[data-cc]'))copy(b.closest('.ex')._code,b);
  else if(b=e.target.closest('[data-run]')){const s=$('.go>span',b.closest('.ex')),code=b.closest('.ex')._code;b.parentElement.querySelectorAll(':scope>div').forEach(x=>x.remove());s.textContent='';
    try{const r=/^\(\(\) =>/.test(code)?new Function('return '+code)():new Function('button',code)(b);if(Array.isArray(r))s.textContent=r.length?r.join(' · '):'Nothing to fix on this page.';}catch(x){s.textContent=x.message;}}});
route();ready(document);
})();
