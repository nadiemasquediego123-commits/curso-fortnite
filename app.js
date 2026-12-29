const $=(s,r=document)=>r.querySelector(s),app=$('#app');
const KEY='camino_pro_v1';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const at=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const hoy=()=>iso(new Date());
const diff=(a,b)=>Math.round((at(a)-at(b))/864e5);
const clean=o=>{o=o&&typeof o==='object'?o:{};const ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
 const ids=new Set(NIV.flatMap(n=>[...n.h,...n.p,...n.x].map(t=>t[0])));
 const D={},Q={},M={};
 for(const[k,v]of Object.entries(ob(o.dias)))if(/^\d{4}-\d\d-\d\d$/.test(k)&&Array.isArray(v))D[k]=v.filter(x=>DIA.some(d=>d[0]===x));
 for(const[k,v]of Object.entries(ob(o.quiz)))if(/^\d{4}-\d\d-\d\d$/.test(k)&&Array.isArray(v))Q[k]=v.slice(0,3).map(x=>[0,1,2].includes(x)?x:null);
 for(const[c]of CAU)M[c]=Math.max(0,Math.floor(Number(ob(o.muertes)[c])||0));
 return{t:Array.isArray(o.t)?[...new Set(o.t.filter(x=>ids.has(x)))]:[],dias:D,quiz:Q,muertes:M,ult:CAU.some(c=>c[0]===o.ult)?o.ult:null,cups:Array.isArray(o.cups)?o.cups.filter(x=>CUPS.some(c=>c[0]===x)):[],
 r:Array.isArray(o.r)?[...new Set(o.r.filter(x=>/^[0-4][abc]$/.test(x)))]:[],
 plan:Object.fromEntries(PLAN.map(([k])=>[k,String(ob(o.plan)[k]??'').slice(0,160)])),
 v:Array.isArray(o.v)?o.v.filter(x=>x&&/^\d{4}-\d\d-\d\d$/.test(x.d)&&Array.isArray(x.n)&&x.n.length===FAS.length&&x.n.every(z=>z>=1&&z<=5)).slice(-12).map(x=>({d:x.d,n:x.n.map(Number)})):[]}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ops=new Set();
let S;try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=clean(null)}
let warned=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!warned){warned=true;toast('Este navegador no deja guardar tu progreso')}}};
const tasks=n=>[...n.h,...n.p,...n.x];
const pct=n=>{const l=tasks(n);return Math.round(l.filter(t=>S.t.includes(t[0])).length/l.length*100)};
const cur=()=>{const i=NIV.findIndex(n=>pct(n)<100);return i<0?NIV.length-1:i};
const good=(k)=>(S.quiz[k]||[]).filter((a,i)=>a===quizOf(k)[i][2]).length;
const xp=()=>{let x=0;NIV.forEach(n=>{x+=n.h.filter(t=>S.t.includes(t[0])).length*10+n.p.filter(t=>S.t.includes(t[0])).length*20+n.x.filter(t=>S.t.includes(t[0])).length*30});
 Object.values(S.dias).forEach(d=>x+=d.length*5);Object.keys(S.quiz).forEach(k=>x+=good(k)*5);return x+S.cups.length*40+S.r.length*25+S.v.length*15};
const retCur=()=>{const i=RET.findIndex((_,j)=>RCH.some(c=>!S.r.includes(j+c[0])));return i<0?RET.length-1:i};
const how=(id,l)=>COMO[id]?`<details class="how" data-how="${id}" ${ops.has(id)?'open':''}><summary>${l||'¿Cómo se hace?'}</summary><ol>${COMO[id].map(x=>`<li>${x}</li>`).join('')}</ol></details>`:'';
const dayOk=k=>(S.dias[k]||[]).length>=3;
const racha=()=>{let d=new Date(),n=0;if(!dayOk(iso(d)))d.setDate(d.getDate()-1);while(dayOk(iso(d))){n++;d.setDate(d.getDate()-1)}return n};
function quizOf(k){const n=((diff(k,'2026-12-29')*3)%QUIZ.length+QUIZ.length)%QUIZ.length;return[0,1,2].map(i=>QUIZ[(n+i)%QUIZ.length])}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.className='on';clearTimeout(tt);tt=setTimeout(()=>e.className='',2600)}
function fiesta(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=['#ffd60a','#2338ff','#12a56c','#d7263d'];
 for(let i=0;i<44;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${Math.random()*100}vw;background:${c[i%4]};--x:${Math.random()*160-80}px;--r:${Math.random()*900}deg;animation-delay:${Math.random()*.5}s`;document.body.append(e);setTimeout(()=>e.remove(),3000)}}
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const T=(t,x)=>`<div class="tk"><label class="task"><input type="checkbox" data-t="${t[0]}" ${S.t.includes(t[0])?'checked':''}><span><b>${t[1]}</b>${t[2]?`<span>${t[2]}</span>`:''}</span><em>${t[3]?t[3]>=60?(t[3]/60).toFixed(1).replace('.0','').replace('.',',')+' h':t[3]+' min':x||''}</em></label>${how(t[0])}${t[4]?codeRow(t[4]):''}</div>`;
const codeRow=k=>`<div class="code"><span><span class="m s" style="font-weight:600">${ISL[k][0]}</span><br>${ISL[k][1]}</span><button class="btn sm" data-copy="${ISL[k][1]}">Copiar</button></div>`;
const vidRow=k=>`<a class="vid" target="_blank" rel="noopener" href="${yt(VID[k][2])}"><i></i><span><b>${VID[k][0]}</b><span>${VID[k][1]}</span></span></a>`;

/* ---------- Hoy ---------- */
function vHoy(){
 const k=hoy(),c=cur(),n=NIV[c],falta=diff('2027-01-04',k),fn=diff('2027-02-13',k),d=S.dias[k]||[];
 const cd=falta>0?[falta,falta===1?'día para la copa del 4 de enero':'días para la copa del 4 de enero']:falta===0?['¡Hoy!','Solo Ranked Cup']:fn>0?[fn,fn===1?'día para el FNCS':'días para el FNCS']:null;
 const w=[];const m=new Date();m.setDate(m.getDate()-((m.getDay()+6)%7));for(let i=0;i<7;i++){const e=iso(m);w.push(`<div class="${dayOk(e)?'on ':''}${e===k?'now':''}">${'LMXJVSD'[i]}<i>${dayOk(e)?'✓':m.getDate()}</i></div>`);m.setDate(m.getDate()+1)}
 const plan=NIV.findIndex((x,i)=>k>=x.f&&(!NIV[i+1]||k<NIV[i+1].f));
 const tot=Object.values(S.muertes).reduce((a,b)=>a+b,0),mx=[...CAU].sort((a,b)=>S.muertes[b[0]]-S.muertes[a[0]])[0];
 return `<section class="hero"><div><h1>Nivel ${c+1}: ${n.t}</h1><p>${n.g}${plan>c?` Según el calendario ya tocaría el nivel ${plan+1}: ponte al día o salta directo a él.`:''}</p><a class="btn y" href="#nivel-${c+1}">${pct(n)?'Seguir':'Empezar'} · ${pct(n)} %</a></div>${cd?`<div class="count"><b ${typeof cd[0]==='string'?'style="font-size:44px"':''}>${cd[0]}</b><span>${cd[1]}</span></div>`:''}</section>
 <section class="quick"><a href="#retakes"><b>Retake de hoy</b><span>${RET[retCur()].n}</span></a><a href="#coach"><b>Revisar una partida</b><span>6 preguntas, 1 minuto</span></a><a href="#islas"><b>Practicar algo puntual</b><span>200 pump, fusil, edición…</span></a></section>
 <div class="g2"><section class="card stack"><div class="hd"><h2>Misiones de hoy</h2><strong>${d.length}/${DIA.length}</strong></div><div class="bar"><i style="width:${d.length/DIA.length*100}%"></i></div>${DIA.map(t=>`<div class="tk"><label class="task"><input type="checkbox" data-d="${t[0]}" ${d.includes(t[0])?'checked':''}><span><b>${t[1]}</b><span>${t[2]}</span></span><em>+5</em></label>${how(t[0])}</div>`).join('')}
 <div class="week">${w.join('')}</div><p class="m s">Con 3 misiones ya cuenta el día para tu racha.</p></section>
 <div class="stack" style="gap:22px"><section class="card stack" id="quiz">${quizHtml(k)}</section>
 <section class="card stack"><h2>¿Por qué moriste?</h2><p class="m s">Un toque al terminar cada partida. En unos días vas a ver tu patrón.</p><div class="causes">${CAU.map(x=>`<button class="cause" data-m="${x[0]}"><span>${x[1]}</span><b>${S.muertes[x[0]]}</b><i style="width:${tot?S.muertes[x[0]]/tot*100:0}%"></i></button>`).join('')}</div>
 ${tot?`<p>${tot>=5?`Tu causa número 1 es <b>"${mx[1].toLowerCase()}"</b> (${S.muertes[mx[0]]} de ${tot}). Se entrena en el <a href="#nivel-${mx[2]}">nivel ${mx[2]}</a>.`:`Llevas ${tot} de las 5 partidas que necesito para decirte tu patrón.`} <button class="btn q sm" data-undo style="margin-left:6px" ${S.ult?'':'hidden'}>Deshacer última</button></p>`:''}</section></div></div>
 <section class="card stack"><h2>Pasar tu progreso a otro dispositivo</h2><p class="m s">Se guarda en este navegador. Para seguir en el celular o la laptop, copia tu código y pégalo allá: reemplaza lo que haya en ese dispositivo.</p><div class="sync"><button class="btn q sm" data-exp>Copiar mi código</button><input id="imp" aria-label="Código de progreso" placeholder="Pega aquí tu código"><button class="btn sm" data-imp>Cargar</button></div></section>`}
function quizHtml(k){const q=quizOf(k),a=S.quiz[k]||[],i=[0,1,2].findIndex(j=>a[j]==null);
 const j=qv??(i<0?3:i);
 if(j>2)return`<h2>¿Qué llamas, IGL?</h2><p><b>${good(k)} de 3 correctas hoy.</b> Mañana tienes 3 situaciones nuevas.</p><button class="btn q sm" data-q="0" style="justify-self:start">Repasar las de hoy</button>`;
 const[s,o,r,e]=q[j],p=a[j];
 return`<div class="hd"><h2>¿Qué llamas, IGL?</h2><strong>${j+1}/3</strong></div><p>${s}</p>${o.map((x,y)=>`<button class="opt ${p!=null?(y===r?'good':y===p?'bad':''):''}" data-a="${y}" data-j="${j}" ${p!=null?'disabled':''}>${x}</button>`).join('')}${p!=null?`<div class="fb"><b>${p===r?'Buena call.':'Mejor la otra.'}</b> ${e}</div><button class="btn sm" data-q="${j+1}" style="justify-self:start">${j<2?'Siguiente':'Ver resultado'}</button>`:''}`}
let qv=null;

/* ---------- Niveles ---------- */
function vNiv(sel){
 const c=cur(),i=sel??c,H=134,xs=NIV.map((_,j)=>[22,50,78,50][j%4]===50?50:[22,50,78,50][j%4]);
 const pts=NIV.map((_,j)=>[xs[j],60+j*H]);let p=`M${pts[0]}`;for(let j=1;j<pts.length;j++){const[a,b]=pts[j-1],[x,y]=pts[j];p+=` C${a} ${b+H/2} ${x} ${y-H/2} ${x} ${y}`}
 const h=60+(NIV.length-1)*H+80;
 return`<div class="hd"><h1>Tus 10 niveles</h1><p class="m">Seis días de preparación, tu regreso el 4 de enero y de ahí al FNCS.</p></div><div class="lv ${sel!=null?'open':''}"><nav class="path" aria-label="Niveles" style="height:${h}px"><svg viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${p}" fill="none" stroke="var(--line)" stroke-width="12" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>${NIV.map((n,j)=>{const x=xs[j],y=60+j*H,r=x>60;const v=pct(n);
 const left=x===50?'calc(50% + 58px)':x<50?'calc(22% + 58px)':'0';
 return`<a class="node ${v===100?'done':j===c?'cur':''}" href="#nivel-${j+1}" ${sel===j?'aria-current="page"':''} style="left:${x}%;top:${y}px" aria-label="Nivel ${j+1}: ${n.t}, ${v} %">${v===100?'✓':n.cup?'★':j+1}</a><div class="nl ${r?'rt':''}" aria-hidden="true" style="top:${y}px;${r?`left:auto;right:calc(22% + 58px)`:`left:${left}`};${x===50?'width:116px':''}">${n.t}<small>${n.d}${v&&v<100?' · '+v+' %':''}</small></div>`}).join('')}</nav><div class="det stack">${detalle(i)}</div></div>`}
function detalle(i){const n=NIV[i],v=pct(n),mi=[...n.h,...n.p].reduce((a,t)=>a+(t[3]||0),0);
 return`<a class="btn q sm back" href="#niveles">← Todos los niveles</a><header class="lh"><h2>Nivel ${i+1}: ${n.t}</h2><p>${n.g}</p><div class="row"><span>${n.d} · ${(mi/60).toFixed(1).replace('.0','').replace('.',',')} h en total</span><span id="lp">${v} %</span></div><div class="bar"><i id="lb" style="width:${v}%"></i></div></header>
 <div class="why"><b>Por qué importa.</b> ${n.w}</div>
 ${n.dia?mapa():''}
 <section class="card stack"><h3>Qué tienes que hacer</h3>${n.h.map(t=>T(t)).join('')}</section>
 <section class="card stack"><h3>Qué tienes que practicar</h3>${n.p.map(t=>T(t)).join('')}</section>
 <section class="card stack"><h3>Qué tienes que mejorar</h3><div class="goal"><div><b>Hoy</b>${n.now}</div><div><b>Meta</b>${n.goal}</div></div><p class="m s">Marca esto cuando lo cumplas. Es lo que te deja pasar de nivel.</p>${n.x.map(t=>T(t,'+30')).join('')}</section>
 <section class="card stack"><h3>Míralo antes de jugar</h3>${n.v.map(vidRow).join('')}<p class="m s">Se abren en YouTube con la búsqueda ya hecha.</p></section>
 ${i<NIV.length-1?`<a class="btn" href="#nivel-${i+2}" style="justify-self:start">Ir al nivel ${i+2}</a>`:''}`}
let ruta='edge',mom='early';
const VER={'edge-early':[1,'Llegas primero, por el lado vacío y con la tormenta cubriéndote la espalda. Los demás pelean por lo que sobra.'],'edge-late':[0,'Buena ruta, mala hora. La tormenta te alcanza por el camino largo y gastas todos tus mats.'],'center-early':[0,'Saliste a tiempo, pero por donde pasan 3 equipos. Si te frenan, llega un tercero.'],'center-late':[0,'Esto es lo que te está matando: tarde, por el centro y con 80 de ping en pleno caos.']};
function mapa(){const e=ruta==='edge',[ok,t]=VER[ruta+'-'+mom];
 return`<section class="card stack map" id="mapa"><h3>Prueba tu rotación</h3><svg viewBox="0 0 600 380" role="img" aria-label="Zona actual, siguiente zona y dos rutas: por el borde y por el centro"><rect width="600" height="380" fill="light-dark(#b9a8ef,#4b2f8f)"/><circle cx="300" cy="196" r="178" fill="light-dark(#f2f5ff,#232a68)"/><circle cx="366" cy="164" r="96" fill="light-dark(#dfe5ff,#323c8c)" stroke="var(--blue)" stroke-width="4" stroke-dasharray="11 9"/><text x="366" y="112" text-anchor="middle" font-size="19" font-weight="750" fill="var(--blue)">Zona nueva</text><text x="16" y="34" font-size="20" font-weight="750" fill="var(--ink)">Tormenta</text>${[[238,196],[276,232],[208,150]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="11" fill="#d7263d"/>`).join('')}<path d="M160 306C210 236 260 208 326 184" fill="none" stroke="#d7263d" stroke-width="7" stroke-linecap="round" opacity="${e?.18:1}"/><path d="M160 306C260 372 400 340 428 236" fill="none" stroke="var(--okf)" stroke-width="7" stroke-linecap="round" opacity="${e?1:.18}"/><circle cx="160" cy="306" r="14" fill="#2338ff" stroke="#fff" stroke-width="4"/><text x="138" y="312" text-anchor="end" font-size="20" font-weight="800" fill="var(--ink)">Tú</text><circle cx="${e?428:328}" cy="${e?234:183}" r="12" fill="${e?'var(--okf)':'#d7263d'}" stroke="#fff" stroke-width="4"/></svg><div class="seg" role="group" aria-label="Ruta"><button data-r="edge" aria-pressed="${e}">Por el borde</button><button data-r="center" aria-pressed="${!e}">Por el centro</button></div><div class="seg" role="group" aria-label="Momento"><button data-mo="early" aria-pressed="${mom==='early'}">Al aparecer la zona</button><button data-mo="late" aria-pressed="${mom==='late'}">Cuando ya cierra</button></div><div class="fb" style="background:var(--${ok?'okbg':'redbg'})" aria-live="polite"><b>${ok?'Así sí.':'Riesgo.'}</b> ${t}</div></section>`}

/* ---------- Pros ---------- */
let lp=17,lk=2.5;
function lab(){const t=Math.round(12*(lp+4*lk)),r=TOP.filter(x=>x[2]>t).length+1,ab=TOP[r-1];
 return`<b>${t} puntos</b><p style="margin-top:8px">${r===1?'Superas al campeón del mundo.':r<=20?`Quedarías ${r}.º en el Mundial, por encima de ${ab?ab[0]:''}.`:'Fuera de los 20 primeros del Mundial.'} ${lp<25?`Con 5 puntos más de puesto por partida subes 60. Para sumar lo mismo con kills necesitas 15 más.`:`Con esos puestos ya compites arriba: ahora sí, busca kills.`}</p>`}
function vPros(){return`<h1>Qué hace diferente a un pro</h1>
 <section class="g2"><div class="card stack"><div class="big">85 %</div><h3>de la diferencia entre el campeón del mundo y el mejor dúo de Brasil son puestos, no kills.</h3><p class="m">SwizzY y Pixie sacaron 193 puntos más que Romero y Lewa. Solo 28 vinieron de eliminaciones. Los otros 165 vinieron de quedar vivos más tiempo, partida tras partida.</p></div>
 <div class="card stack"><div class="big">99</div><h3>puntos separan a dos dúos con las mismas 42 kills.</h3><p class="m">vic0 y Malibuca quedaron terceros con 521. Tjino y PabloWingu, séptimos con 422. Pelearon igual, pero rotaron y terminaron distinto. Y solo esconderse tampoco alcanza: con 20 kills, Golden y Ozone quedaron 17.º.</p></div></section>
 <section class="card stack"><div class="hd"><h2>Los 20 mejores dúos del Mundial 2026</h2><div class="key"><span><i></i>Puntos por puesto</span><span><i></i>Puntos por kills</span></div></div><div class="rows">${TOP.map((x,i)=>{const k=x[4]*4;return`<div class="r ${x[1]==='BR'?'br':''}" title="${x[0]} (${x[1]}): ${x[2]-k} por puesto, ${k} por ${x[4]} kills, ${x[3]} victoria${x[3]===1?'':'s'}"><span>${i+1}</span><b>${x[0]}</b><div class="t"><i style="width:${(x[2]-k)/525*100}%"></i><i style="width:${k/525*100}%"></i></div><strong>${x[2]}</strong></div>`}).join('')}</div><p class="m s">Amberes, 26 y 27 de septiembre de 2026, 12 partidas. Cada kill valía 4 puntos y ganar una partida, 65. El reparto lo calculé yo a partir de los puntos y las kills publicadas. En amarillo, el mejor dúo de tu región.</p></section>
 <section class="g2"><div class="card stack"><h2>Juega con los números</h2><p class="m">¿Qué te sube más: matar o quedar más arriba?</p><label for="lp"><b>Puntos por puesto, por partida: <span id="lpv">${lp}</span></b></label><input type="range" id="lp" min="0" max="40" value="${lp}"><label for="lk"><b>Kills del dúo por partida: <span id="lkv">${String(lk).replace('.',',')}</span></b></label><input type="range" id="lk" min="0" max="6" step="0.25" value="${lk}"><p class="m s">Para comparar: el campeón hizo 30,8 y 3,25. Romero y Lewa, 17 y 2,7.</p></div><div class="out" id="lout" aria-live="polite">${lab()}</div></section>
 <section class="card"><h2 style="margin-bottom:16px">El sello de ser pro: lo que todos comparten</h2><ol class="seal">${SELLO.map(s=>`<li><h3>${s[0]}</h3><p class="m">${s[1]}</p></li>`).join('')}</ol></section>
 <section class="stack"><h2>Lo mejor de cada uno</h2><p class="m">Toca un nombre para ver el dato y qué puedes copiar.</p><div class="g3" style="align-items:start">${PROS.map(p=>`<details class="p"><summary><b>${p[0]}</b><span>${p[1]}</span></summary><div><p>${p[2]}</p><p class="you"><b>Para ti:</b> ${p[3]}</p></div></details>`).join('')}</div></section>
 <section class="card stack" id="ping"><h2>Tu ping: cómo competir con 80–90</h2><p>No encontré ningún pro que explique cómo compite con ese ping, así que estas 4 reglas son mi recomendación a partir de cómo funciona la red y de los datos de arriba. La buena noticia: lo que más separa a los pros, rotar y colocarse, casi no depende del ping.</p><ol class="seal">${PING.map(s=>`<li><h3>${s[0]}</h3><p class="m">${s[1]}</p></li>`).join('')}</ol><p class="m">La parte difícil: en box fights parejos contra pros de Brasil vas a tener desventaja. Tu meta es llegar a esas peleas con mejor posición, más mats o el rival ya herido.</p></section>
 <section class="card stack"><h2>Fuentes</h2><ul class="src">${SRC.map(s=>`<li><a target="_blank" rel="noopener" href="${s[1]}">${s[0]}</a></li>`).join('')}</ul><p class="m s">Los datos de movimiento del Major 2 vienen de una sola fuente, el equipo Elite Esports, que además analiza a su propio dúo en el caso de la misma caída. No hay estadísticas públicas que midan la mecánica de cada pro: esas descripciones son de prensa.</p></section>`}

/* ---------- Entrenar ---------- */
let fi='Escopeta 200',ri=null,rs=0,play=null;
const sub=v=>`<div class="seg sub" role="group" aria-label="Entrenar">${[['retakes','Retakes'],['islas','Islas'],['videos','Videos'],['diccionario','Diccionario']].map(x=>`<a href="#${x[0]}" ${x[0]===v?'aria-current="page"':''}>${x[1]}</a>`).join('')}</div>`;
function vRet(){if(ri==null){ri=retCur();rs=0}const R=RET[ri];
 return`${sub('retakes')}<div class="hd"><h1>Aprende a retakear</h1><p class="m">Retakear es recuperar la altura sin que te peguen mientras subes.</p></div>
 <div class="rtabs" role="group" aria-label="Retakes">${RET.map((x,i)=>{const n=RCH.filter(c=>S.r.includes(i+c[0])).length;return`<button data-ri="${i}" aria-pressed="${i===ri}"><b>${i+1}. ${x.n}</b><span>${n===3?'Dominado':n?n+' de 3 etapas':x.lado}</span></button>`}).join('')}</div>
 <section class="card ret"><div class="stack"><h2>${R.n}</h2><p class="m">${R.para}</p><div class="v3"><svg id="esc" viewBox="0 0 460 370" role="img" aria-label="Modelo 3D del retake, paso ${rs+1}: ${R.s[rs][0]}">${escena(ri,rs)}</svg><p class="m s">Arrastra para girar. En amarillo, lo que pones en este paso. Es un esquema simplificado: el ritmo míralo en el video.</p></div></div>
 <div class="stack"><ol class="pasos">${R.s.map((x,i)=>`<li><button data-rs="${i}" ${i===rs?'aria-current="step"':''}>${x[0]}</button></li>`).join('')}</ol><div class="seg"><button data-rmove="-1" ${rs?'':'disabled'}>Atrás</button><button data-rmove="1" ${rs<R.s.length-1?'':'disabled'}>Siguiente</button><button data-play aria-pressed="${!!play}">${play?'Parar':'Ver completo'}</button></div>
 <div class="fb" style="background:var(--redbg)"><b>Error típico.</b> ${R.err}</div></div></section>
 <section class="g2"><div class="card stack"><h2>Domínalo en 3 etapas</h2>${RCH.map(c=>`<label class="task"><input type="checkbox" data-r3="${ri+c[0]}" ${S.r.includes(ri+c[0])?'checked':''}><span><b>${c[1]}</b><span>${c[2]}</span></span><em>+25</em></label>`).join('')}${codeRow('bfree')}${codeRow('ret1')}</div>
 <div class="card stack"><h2>Míralo en video</h2>${R.vid.map(v=>`<a class="vid" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v[0]}&t=${v[1]}s"><i></i><span><b>${v[2]}</b><span>Abre justo en el minuto ${Math.floor(v[1]/60)}:${String(v[1]%60).padStart(2,'0')}</span></span></a>`).join('')}${R.nota?`<p>${R.nota}</p>`:''}<p class="m s">Saqué los pasos de estos tutoriales y de dos guías escritas. Algunos videos son de temporadas anteriores, pero las piezas son las mismas.</p></div></section>
 <section class="card stack"><h2>¿Voy por la altura o no?</h2><p class="m">Marca lo que pasa en tu partida.</p><div class="seg">${DEC.map(d=>`<button data-dec="${d[0]}" aria-pressed="${dec.has(d[0])}">${d[1]}</button>`).join('')}</div>${veredicto()}</section>
 <section class="card stack"><h2>Cómo ganar altura y no perderla</h2><ol class="seal"><li><h3>Llega antes</h3><p class="m">La altura más fácil es la que nadie disputa. Rota temprano y ocupa el cerro o el techo.</p></li><li><h3>Pared antes que rampa</h3><p class="m">Siempre. Una rampa sola se rompe con dos disparos y te caes.</p></li><li><h3>Sal por el lado contrario</h3><p class="m">Si el rival está a tu izquierda, tu salto o tu edición van a la derecha.</p></li><li><h3>Arriba, primero cono</h3><p class="m">Al llegar, pon el cono sobre el rival y recién ahí mira hacia abajo.</p></li><li><h3>Sin mats no hay retake</h3><p class="m">Enciérrate, tapa el techo y espera. Aguantar abajo también es una jugada.</p></li><li><h3>Con tu ping</h3><p class="m">Usa retakes cubiertos (1, 2 y 3). Los que dependen de editar a la vez que el rival te salen más caros.</p></li></ol></section>`}
const dec=new Set();
function veredicto(){const b=k=>dec.has(k);let t,o=0;if(!dec.size)t='Toca lo que se cumpla y te digo qué haría.';
 else if(!b('mats'))t='<b>No subas.</b> Con pocos mats te quedas a medio camino. Enciérrate, tapa el techo y consigue mats.';
 else if(!b('vida'))t='<b>Primero cúrate.</b> Un solo disparo mientras subes te elimina.';
 else if(b('zona'))t='<b>Sigue la zona.</b> Subir ahora te deja en la tormenta. Muévete y busca altura más adelante.';
 else if(!b('esc'))t='<b>Recarga antes.</b> Llegar arriba sin escopeta es regalar la pelea.';
 else if(b('ang')){o=1;t='<b>Solo cubierto.</b> Usa la subida envuelta o sal por el lado contrario. Nada de saltos abiertos.'}
 else{o=1;t='<b>Sube.</b> Si está justo encima, cone-rush. Si está adelante, doble rampa con pared.'}
 return`<div class="fb" aria-live="polite" ${dec.size?`style="background:var(--${o?'okbg':'redbg'})"`:''}>${t}</div>`}
function vIsl(){const g=k=>Object.values(ISL).filter(x=>x[2]===k);const ks=['Escopeta 200','Fusil','Edición','Construcción','Retakes','Piezas','Zone Wars','Puntería','Todo en uno'];
 return`${sub('islas')}<h1>¿Qué quieres mejorar hoy?</h1><div class="skills" role="group" aria-label="Habilidad">${ks.map(k=>`<button data-f="${k}" aria-pressed="${k===fi}"><b>${k}</b><span>${g(k).length} ${g(k).length===1?'isla':'islas'}</span></button>`).join('')}</div>
 <div class="why"><b>Qué hacer ahí:</b> ${RUT[fi]}${fi==='Retakes'?' <a href="#retakes">Ver los pasos en 3D</a>.':''}</div>
 <div class="g3">${g(fi).map(x=>`<article class="card stack" style="padding:18px"><h3>${x[0]}</h3><p class="m s">${x[3]}</p><p class="s"><b>${x[4]||'Por confirmar en el juego'}</b></p><div class="code">${x[1]}<button class="btn sm" data-copy="${x[1]}">Copiar</button></div></article>`).join('')}</div>
 <p class="m s">En el juego: Descubrir → buscar → pega el código. No probé las islas dentro del juego. Si una no carga, prueba otra de la misma habilidad y avísame.</p>
 <section class="card stack"><h2>Qué llevar esta temporada</h2><p><b>Cerca:</b> Knock Tally Shotgun. <b>Media distancia:</b> Crown Holder AR, o Shield Breaker AR contra escudos. <b>Movilidad:</b> Gambit's Deck, que da doble salto. <b>Curas:</b> Chug Splash y minis.</p><p class="m s">Según dos guías de diciembre de 2026. El loot de las copas puede ser distinto: revísalo en Competir.</p></section>`}
function vVid(){const ks=[...new Set(Object.values(VID).map(x=>x[3]))];return`${sub('videos')}<h1>Videos para copiar ideas</h1><section class="stack"><h2>Retakes, en el minuto exacto</h2><div class="g3">${RET.flatMap(R=>R.vid.slice(0,1).map(v=>`<a class="vid" style="background:var(--card)" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v[0]}&t=${v[1]}s"><i></i><span><b>${R.n}</b><span>${v[2]}</span></span></a>`)).join('')}</div></section>${ks.map(k=>`<section class="stack"><h2>${k}</h2><div class="g3">${Object.keys(VID).filter(v=>VID[v][3]===k).map(v=>vidRow(v).replace('class="vid"','class="vid" style="background:var(--card)"')).join('')}</div></section>`).join('')}<p class="m s">Los de retakes son videos concretos. Los demás abren una búsqueda de YouTube, para que veas los más recientes.</p>`}
const vDic=()=>`${sub('diccionario')}<h1>Diccionario</h1><p class="m">Las palabras que uso en la página, en simple.</p><dl class="dic">${DIC.map(d=>`<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('')}</dl>`;

/* ---------- Coach ---------- */
let nota=FAS.map(()=>0),verRes=false;
function resultado(n){const o=FAS.map((f,i)=>[n[i],i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,2);return o.filter((x,j)=>!j||x[0]<4)}
function vCoach(){const u=S.v.at(-1),res=verRes&&u?resultado(u.n):null;
 return`<h1>Tu coach</h1><p class="m" style="max-width:46em">Lo que más venden los coaches es revisar tus partidas y darte un plan. Aquí tienes las dos cosas gratis.</p>
 <section class="card stack" id="rev"><h2>Revisar partida</h2>${res?`<p>Lo que más te está costando:</p>${res.map(([v,i],j)=>{const f=FAS[i];return`<div class="${j?'fb':'why'}"><b>${j+1}. ${f[1]} (${v} de 5).</b> ${f[4]} <a href="#${f[3]?'nivel-'+f[3]:'retakes'}">${f[3]?'Ir al nivel '+f[3]:'Ir a retakes'}</a></div>`}).join('')}<button class="btn sm" data-otra style="justify-self:start">Revisar otra partida</button>`:
 `<p class="m">Abre la repetición y ponle nota a cada fase. 1 es muy mal, 5 es muy bien.</p>${FAS.map((f,i)=>`<div class="nota"><span><b>${f[1]}</b><span class="m s">${f[2]}</span></span><div role="group" aria-label="${f[1]}">${[1,2,3,4,5].map(v=>`<button data-n="${i}-${v}" aria-pressed="${nota[i]===v}">${v}</button>`).join('')}</div></div>`).join('')}<button class="btn" data-res style="justify-self:start" ${nota.every(Boolean)?'':'disabled'}>Ver qué corregir</button>`}
 ${S.v.length>1?`<h3>Tu progreso por fase</h3><div class="hist">${FAS.map((f,i)=>{const a=S.v.map(x=>x.n[i]);return`<div><b>${f[1]}</b><span class="bars" role="img" aria-label="${f[1]}: ${a.join(', ')}">${a.map(v=>`<i style="height:${v*20}%"></i>`).join('')}</span><strong>${(a.reduce((p,q)=>p+q,0)/a.length).toFixed(1).replace('.',',')}</strong></div>`}).join('')}</div><p class="m s">Cada barra es una partida, de la más antigua a la más nueva. El número es tu promedio.</p>`:''}</section>
 <section class="card stack"><h2>Hoja de partida</h2><p class="m">Llénala una vez y léela antes de cada copa. Se guarda sola.</p><div class="g2" style="gap:14px">${PLAN.map(p=>`<label class="fld"><b>${p[1]}</b><textarea rows="2" maxlength="160" data-pl="${p[0]}" placeholder="${p[2]}">${esc(S.plan[p[0]])}</textarea></label>`).join('')}</div><button class="btn q sm" data-cplan style="justify-self:start">Copiar para mi dúo</button></section>
 <section class="stack"><h2>Qué venden los coaches y por qué</h2><p class="m" style="max-width:46em">Revisé cursos y coachings de 9 vendedores. Casi todos repiten estas piezas. En verde, dónde la tienes aquí.</p><div class="g3">${VENDEN.map(v=>`<article class="card stack" style="padding:18px;gap:9px"><h3>${v[0]}</h3><p>${v[1]}</p><p class="m s"><b>Por qué sirve:</b> ${v[2]}</p><p class="aqui">${v[3]}</p></article>`).join('')}</div></section>
 <section class="card stack"><h2>¿Vale la pena pagar?</h2><p><b>Antes del 4 de enero, no.</b> Tu problema ya está claro: rotación y retakes. Primero practica eso.</p><p><b>Después de la copa,</b> lo que más te daría por tu dinero es una revisión de 2 o 3 partidas tuyas, no un curso de cientos de videos. Y cuando tengas trío, un pack de caída y rutas puede ahorrarles tiempo.</p><p class="m">Antes de pagar: pide ver un ejemplo de revisión, comprueba sus resultados en Fortnite Tracker, lee la política de reembolso y desconfía de "gana el doble en 30 días".</p></section>
 <section class="stack"><h2>Comparación de programas</h2><div class="g3" style="align-items:start">${CUR.map(c=>`<details class="p"><summary><b>${c[0]}</b><span>${c[2]}</span><small class="m">${c[1]}</small></summary><div><p>${c[3]}</p><p class="you"><b>Ojo:</b> ${c[4]}</p><a target="_blank" rel="noopener" href="${c[5]}">Ver su página</a></div></details>`).join('')}</div><p class="m s">Precios vistos el 29 de diciembre de 2026 en las páginas de cada vendedor. Los logros y testimonios los publican ellos mismos: no pude comprobarlos ni encontré reseñas independientes. No entré al contenido de pago.</p></section>`}

/* ---------- Torneos ---------- */
const MES=['ene','feb'];
function vTor(){const n=S.cups.length,k=hoy();return`<h1>Torneos</h1>
 <section class="g2"><div class="card stack"><div class="hd"><h2>Rumbo a los 14</h2><strong>${n}/14</strong></div><div class="bar"><i style="width:${Math.min(100,n/14*100)}%"></i></div><p>El FNCS 2026 pedía haber jugado <b>14 torneos de Epic en 180 días</b>. Llevas años sin competir, así que empieza a sumar el 4 de enero. Desde ese día hasta el FNCS hay 17 copas en este calendario.</p><p class="m s">Las reglas de 2027 no habían salido cuando lo revisé, y no pude confirmar si las Ranked Cups cuentan. Verifícalo en Competir.</p></div>
 <div class="card stack"><h2>El FNCS 2027 es en tríos</h2><p>Tu dúo fijo ya no alcanza: necesitan un tercero antes del 13 de febrero. Es el <a href="#nivel-8">nivel 8</a>. Con tu dúo pueden jugar el clasificatorio de Reload, que sí es en dúos: rondas el 16 y 17 de enero.</p><p class="m s">Requisitos de 2026: 13 años o más, nivel de cuenta 350, Oro en ranked, dos pasos activos y, en PC, Secure Boot, TPM e IOMMU.</p></div></section>
 <section class="card stack"><div class="hd"><h2>Calendario</h2><p class="m s">Marca las que juegues.</p></div>${CUPS.map(c=>{const d=at(c[0]);return`<label class="task cup ${c[3]?'big1':''}"><input type="checkbox" data-c="${c[0]}" ${S.cups.includes(c[0])?'checked':''} aria-label="${c[1]}, ${d.getDate()} de ${MES[d.getMonth()]}"><span class="d">${['dom','lun','mar','mié','jue','vie','sáb'][d.getDay()]} ${d.getDate()} ${MES[d.getMonth()]}</span><span><b>${c[1]}</b>${c[2]||c[0]===k?`<span>${c[0]===k?'¡Hoy! ':''}${c[2]}</span>`:''}</span></label>`}).join('')}<p class="m s">Fechas de Epic recogidas por GameRiv y TeamTavern. No encontré los horarios de Brasil: míralos en el juego, en Competir.</p></section>`}

/* ---------- Navegación ---------- */
const I={hoy:'<path d="M4 11l8-7 8 7v9H4z"/>',niveles:'<path d="M4 20h5v-5h5v-5h6"/>',pros:'<path d="M12 3l2.8 5.8 6.2.9-4.500 4.400 1 6.200L12 17.300 6.500 20.300l1-6.200L3 9.700l6.200-.9z"/>',coach:'<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 10l2.500 2.500L16 8"/>',entrenar:'<circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',torneos:'<path d="M7 4h10v6a5 5 0 01-10 0zM12 15v5M8 20h8M7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4"/>'};
const N=[['hoy','Hoy'],['niveles','Niveles'],['retakes','Entrenar'],['coach','Coach'],['pros','Pros'],['torneos','Torneos']];
const view=()=>{const h=location.hash.slice(1),m=h.match(/^nivel-(\d+)$/);if(m&&NIV[m[1]-1])return['niveles',m[1]-1];if(h==='entrenar')return['islas',null];return[VIS[h]?h:'hoy',null]};
const VIS={hoy:vHoy,niveles:s=>vNiv(s),retakes:vRet,islas:vIsl,videos:vVid,diccionario:vDic,coach:vCoach,pros:vPros,torneos:vTor};
function render(){const[v,s]=view();
 $('#tabs').innerHTML=N.map(n=>`<a href="#${n[0]}" ${n[0]===v||n[0]==='retakes'&&['islas','videos','diccionario'].includes(v)?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[n[0]==='retakes'?'entrenar':n[0]]}</svg>${n[1]}</a>`).join('');
 const r=racha();$('#chips').innerHTML=`<span title="Días seguidos con 3 misiones o más">Racha ${r}</span><span>${xp()} XP</span>`;
 app.innerHTML=VIS[v](s)}
/* vuelve a dibujar sin perder el foco */
function redraw(sel){render();if(sel)$(sel,app)?.focus({preventScroll:true})}
addEventListener('hashchange',()=>{qv=null;parar();ri=null;verRes=false;render();scrollTo(0,0);app.focus({preventScroll:true})});
app.addEventListener('change',e=>{const x=e.target,d=x.dataset;
 const tog=(a,i)=>{const p=a.indexOf(i);p<0?a.push(i):a.splice(p,1)};
 if(d.t){const n=NIV.find(n=>tasks(n).some(t=>t[0]===d.t)),b=pct(n);tog(S.t,d.t);save();redraw(`[data-t="${d.t}"]`);if(b<100&&pct(n)===100){fiesta();toast(`¡Nivel ${NIV.indexOf(n)+1} completado!`)}}
 else if(d.d){const k=hoy(),a=S.dias[k]??=[];const b=a.length;tog(a,d.d);save();redraw(`[data-d="${d.d}"]`);if(b===2&&a.length===3)toast(`Día cumplido. Racha: ${racha()}`);if(b===DIA.length-1&&a.length===DIA.length){fiesta();toast('¡Todas las misiones de hoy!')}}
 else if(d.r3){const i=+d.r3[0],b=RCH.every(c=>S.r.includes(i+c[0]));tog(S.r,d.r3);save();redraw(`[data-r3="${d.r3}"]`);if(!b&&RCH.every(c=>S.r.includes(i+c[0]))){fiesta();toast(`¡Dominaste: ${RET[i].n}!`)}}
 else if(d.c){tog(S.cups,d.c);save();redraw(`[data-c="${d.c}"]`)}});
app.addEventListener('toggle',e=>{const h=e.target.dataset?.how;if(h)e.target.open?ops.add(h):ops.delete(h)},true);
const parar=()=>{clearInterval(play);play=null};
/* girar el modelo arrastrando */
let gx=null;app.addEventListener('pointerdown',e=>{if(e.target.closest('#esc')){gx=e.clientX;e.target.closest('#esc').setPointerCapture?.(e.pointerId)}});
addEventListener('pointermove',e=>{if(gx==null||!$('#esc'))return;yaw+=(e.clientX-gx)*.01;gx=e.clientX;$('#esc').innerHTML=escena(ri,rs)});
for(const ev of['pointerup','pointercancel'])addEventListener(ev,()=>gx=null);
app.addEventListener('input',e=>{if(e.target.dataset.pl){S.plan[e.target.dataset.pl]=e.target.value;save();return}
 if(e.target.id==='lp')lp=+e.target.value;else if(e.target.id==='lk')lk=+e.target.value;else return;$('#lpv').textContent=lp;$('#lkv').textContent=String(lk).replace('.',',');$('#lout').innerHTML=lab()});
async function copiar(t,ok){try{await navigator.clipboard.writeText(t);toast(ok);return true}catch(e){toast('No pude copiar. Cópialo a mano: '+t.slice(0,24));return false}}
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.copy)copiar(d.copy,'Código copiado');
 else if(d.a!=null){const k=hoy(),a=S.quiz[k]??=[null,null,null];a[+d.j]=+d.a;qv=+d.j;if(!a.includes(null)){const m=S.dias[k]??=[];if(!m.includes('e'))m.push('e')}save();redraw('#quiz [data-q]')}
 else if(d.ri!=null){parar();ri=+d.ri;rs=0;redraw(`[data-ri="${ri}"]`)}
 else if(d.rs!=null){parar();rs=+d.rs;redraw(`[data-rs="${rs}"]`)}
 else if(d.rmove){parar();rs=Math.max(0,Math.min(RET[ri].s.length-1,rs+ +d.rmove));redraw(`[data-rmove="${d.rmove}"]`)}
 else if('play'in d){if(play){parar();redraw('[data-play]')}else{rs=0;play=setInterval(()=>{if(rs>=RET[ri].s.length-1)parar();else rs++;const f=document.activeElement?.dataset?.play!=null;redraw(f?'[data-play]':null)},1500);redraw('[data-play]')}}
 else if(d.dec){dec.has(d.dec)?dec.delete(d.dec):dec.add(d.dec);redraw(`[data-dec="${d.dec}"]`)}
 else if(d.n){const[i,v]=d.n.split('-').map(Number);nota[i]=v;redraw(`[data-n="${d.n}"]`)}
 else if('res'in d){S.v.push({d:hoy(),n:[...nota]});S.v=S.v.slice(-12);nota=FAS.map(()=>0);verRes=true;const m=S.dias[hoy()]??=[];if(!m.includes('d'))m.push('d');save();redraw('#rev a')}
 else if('otra'in d){verRes=false;redraw('#rev button')}
 else if('cplan'in d)copiar(PLAN.map(p=>p[1]+': '+(S.plan[p[0]]||'—')).join('\n'),'Hoja copiada');
 else if(d.q!=null){qv=+d.q;redraw('#quiz button:not(:disabled)')}
 else if(d.m){S.muertes[d.m]++;S.ult=d.m;const k=hoy(),m=S.dias[k]??=[];if(!m.includes('c'))m.push('c');save();redraw(`[data-m="${d.m}"]`)}
 else if('undo'in d){if(S.ult&&S.muertes[S.ult]>0)S.muertes[S.ult]--;S.ult=null;save();render()}
 else if(d.r){ruta=d.r;$('#mapa').outerHTML=mapa();$(`[data-r="${d.r}"]`).focus({preventScroll:true})}
 else if(d.mo){mom=d.mo;$('#mapa').outerHTML=mapa();$(`[data-mo="${d.mo}"]`).focus({preventScroll:true})}
 else if(d.f){fi=d.f;redraw(`[data-f="${d.f}"]`)}
 else if('exp'in d)copiar(btoa(unescape(encodeURIComponent(JSON.stringify(S)))),'Código copiado. Pégalo en el otro dispositivo');
 else if('imp'in d){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim()))));if(!Array.isArray(o.t))throw 0;S=clean(o);save();render();toast('Progreso cargado')}catch(err){toast('Ese código no es válido. Cópialo completo')}}});
/* al volver a la pestaña otro día, refresca la fecha */
let dia=hoy();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&hoy()!==dia){dia=hoy();qv=null;render()}});
render();
