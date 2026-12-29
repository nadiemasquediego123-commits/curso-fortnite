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
 return{t:Array.isArray(o.t)?[...new Set(o.t.filter(x=>ids.has(x)))]:[],dias:D,quiz:Q,muertes:M,ult:CAU.some(c=>c[0]===o.ult)?o.ult:null,cups:Array.isArray(o.cups)?o.cups.filter(x=>CUPS.some(c=>c[0]===x)):[]}};
let S;try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=clean(null)}
let warned=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!warned){warned=true;toast('Este navegador no deja guardar tu progreso')}}};
const tasks=n=>[...n.h,...n.p,...n.x];
const pct=n=>{const l=tasks(n);return Math.round(l.filter(t=>S.t.includes(t[0])).length/l.length*100)};
const cur=()=>{const i=NIV.findIndex(n=>pct(n)<100);return i<0?NIV.length-1:i};
const good=(k)=>(S.quiz[k]||[]).filter((a,i)=>a===quizOf(k)[i][2]).length;
const xp=()=>{let x=0;NIV.forEach(n=>{x+=n.h.filter(t=>S.t.includes(t[0])).length*10+n.p.filter(t=>S.t.includes(t[0])).length*20+n.x.filter(t=>S.t.includes(t[0])).length*30});
 Object.values(S.dias).forEach(d=>x+=d.length*5);Object.keys(S.quiz).forEach(k=>x+=good(k)*5);return x+S.cups.length*40};
const dayOk=k=>(S.dias[k]||[]).length>=3;
const racha=()=>{let d=new Date(),n=0;if(!dayOk(iso(d)))d.setDate(d.getDate()-1);while(dayOk(iso(d))){n++;d.setDate(d.getDate()-1)}return n};
function quizOf(k){const n=((diff(k,'2026-12-29')*3)%QUIZ.length+QUIZ.length)%QUIZ.length;return[0,1,2].map(i=>QUIZ[(n+i)%QUIZ.length])}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.className='on';clearTimeout(tt);tt=setTimeout(()=>e.className='',2600)}
function fiesta(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=['#ffd60a','#2338ff','#12a56c','#d7263d'];
 for(let i=0;i<44;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${Math.random()*100}vw;background:${c[i%4]};--x:${Math.random()*160-80}px;--r:${Math.random()*900}deg;animation-delay:${Math.random()*.5}s`;document.body.append(e);setTimeout(()=>e.remove(),3000)}}
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const T=(t,x)=>`<label class="task"><input type="checkbox" data-t="${t[0]}" ${S.t.includes(t[0])?'checked':''}><span><b>${t[1]}</b>${t[2]?`<span>${t[2]}</span>`:''}</span><em>${t[3]?t[3]>=60?(t[3]/60).toFixed(1).replace('.0','').replace('.',',')+' h':t[3]+' min':x||''}</em></label>${t[4]?codeRow(t[4]):''}`;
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
 <div class="g2"><section class="card stack"><div class="hd"><h2>Misiones de hoy</h2><strong>${d.length}/5</strong></div><div class="bar"><i style="width:${d.length*20}%"></i></div>${DIA.map(t=>`<label class="task"><input type="checkbox" data-d="${t[0]}" ${d.includes(t[0])?'checked':''}><span><b>${t[1]}</b><span>${t[2]}</span></span><em>+5</em></label>`).join('')}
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
let fi='Todo';
function vEnt(){const ks=['Todo',...new Set(Object.values(ISL).map(x=>x[2])),...new Set(Object.values(VID).map(x=>x[3]))];const f=(o,i)=>Object.entries(o).filter(([,x])=>fi==='Todo'||x[i]===fi);const a=f(ISL,2),b=f(VID,3);
 return`<h1>Entrenar</h1><div class="seg" role="group" aria-label="Filtrar">${ks.map(k=>`<button data-f="${k}" aria-pressed="${k===fi}">${k}</button>`).join('')}</div>
 ${a.length?`<section class="stack"><h2>Islas de Creativo</h2><div class="g3">${a.map(([k,x])=>`<article class="card stack" style="padding:18px"><h3>${x[0]}</h3><p class="m s">${x[3]}</p><div class="code">${x[1]}<button class="btn sm" data-copy="${x[1]}">Copiar</button></div></article>`).join('')}</div><p class="m s">Los códigos son de listas de diciembre de 2026 y no los probé dentro del juego. Si uno no carga, dime cuál y lo cambio.</p></section>`:''}
 ${b.length?`<section class="stack"><h2>Videos para copiar ideas</h2><div class="g3">${b.map(([k])=>vidRow(k).replace('class="vid"','class="vid" style="background:var(--card)"')).join('')}</div></section>`:''}
 <section class="card stack"><h2>Qué llevar esta temporada</h2><p><b>Cerca:</b> Knock Tally Shotgun. <b>Media distancia:</b> Crown Holder AR, o Shield Breaker AR si peleas mucho contra escudos. <b>Movilidad:</b> Gambit's Deck, que da doble salto. <b>Curas:</b> Chug Splash y minis.</p><p class="m s">Según dos guías de diciembre de 2026, después del ajuste del día 10. El loot de las copas puede ser distinto: revísalo en Competir antes del 4.</p></section>`}

/* ---------- Torneos ---------- */
const MES=['ene','feb'];
function vTor(){const n=S.cups.length,k=hoy();return`<h1>Torneos</h1>
 <section class="g2"><div class="card stack"><div class="hd"><h2>Rumbo a los 14</h2><strong>${n}/14</strong></div><div class="bar"><i style="width:${Math.min(100,n/14*100)}%"></i></div><p>El FNCS 2026 pedía haber jugado <b>14 torneos de Epic en 180 días</b>. Llevas años sin competir, así que empieza a sumar el 4 de enero. Desde ese día hasta el FNCS hay 17 copas en este calendario.</p><p class="m s">Las reglas de 2027 no habían salido cuando lo revisé, y no pude confirmar si las Ranked Cups cuentan. Verifícalo en Competir.</p></div>
 <div class="card stack"><h2>El FNCS 2027 es en tríos</h2><p>Tu dúo fijo ya no alcanza: necesitan un tercero antes del 13 de febrero. Es el <a href="#nivel-8">nivel 8</a>. Con tu dúo pueden jugar el clasificatorio de Reload, que sí es en dúos: rondas el 16 y 17 de enero.</p><p class="m s">Requisitos de 2026: 13 años o más, nivel de cuenta 350, Oro en ranked, dos pasos activos y, en PC, Secure Boot, TPM e IOMMU.</p></div></section>
 <section class="card stack"><div class="hd"><h2>Calendario</h2><p class="m s">Marca las que juegues.</p></div>${CUPS.map(c=>{const d=at(c[0]);return`<label class="task cup ${c[3]?'big1':''}"><input type="checkbox" data-c="${c[0]}" ${S.cups.includes(c[0])?'checked':''} aria-label="${c[1]}, ${d.getDate()} de ${MES[d.getMonth()]}"><span class="d">${['dom','lun','mar','mié','jue','vie','sáb'][d.getDay()]} ${d.getDate()} ${MES[d.getMonth()]}</span><span><b>${c[1]}</b>${c[2]||c[0]===k?`<span>${c[0]===k?'¡Hoy! ':''}${c[2]}</span>`:''}</span></label>`}).join('')}<p class="m s">Fechas de Epic recogidas por GameRiv y TeamTavern. No encontré los horarios de Brasil: míralos en el juego, en Competir.</p></section>`}

/* ---------- Navegación ---------- */
const I={hoy:'<path d="M4 11l8-7 8 7v9H4z"/>',niveles:'<path d="M4 20h5v-5h5v-5h6"/>',pros:'<path d="M12 3l2.8 5.8 6.2.9-4.500 4.400 1 6.200L12 17.300 6.500 20.300l1-6.200L3 9.700l6.200-.9z"/>',entrenar:'<circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',torneos:'<path d="M7 4h10v6a5 5 0 01-10 0zM12 15v5M8 20h8M7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4"/>'};
const N=[['hoy','Hoy'],['niveles','Niveles'],['pros','Pros'],['entrenar','Entrenar'],['torneos','Torneos']];
const view=()=>{const h=location.hash.slice(1),m=h.match(/^nivel-(\d+)$/);if(m&&NIV[m[1]-1])return['niveles',m[1]-1];return[N.some(n=>n[0]===h)?h:'hoy',null]};
function render(){const[v,s]=view();
 $('#tabs').innerHTML=N.map(n=>`<a href="#${n[0]}" ${n[0]===v?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[n[0]]}</svg>${n[1]}</a>`).join('');
 const r=racha();$('#chips').innerHTML=`<span title="Días seguidos con 3 misiones o más">Racha ${r}</span><span>${xp()} XP</span>`;
 app.innerHTML={hoy:vHoy,niveles:()=>vNiv(s),pros:vPros,entrenar:vEnt,torneos:vTor}[v]()}
/* vuelve a dibujar sin perder el foco */
function redraw(sel){render();if(sel)$(sel,app)?.focus({preventScroll:true})}
addEventListener('hashchange',()=>{qv=null;render();scrollTo(0,0);app.focus({preventScroll:true})});
app.addEventListener('change',e=>{const x=e.target,d=x.dataset;
 const tog=(a,i)=>{const p=a.indexOf(i);p<0?a.push(i):a.splice(p,1)};
 if(d.t){const n=NIV.find(n=>tasks(n).some(t=>t[0]===d.t)),b=pct(n);tog(S.t,d.t);save();redraw(`[data-t="${d.t}"]`);if(b<100&&pct(n)===100){fiesta();toast(`¡Nivel ${NIV.indexOf(n)+1} completado!`)}}
 else if(d.d){const k=hoy(),a=S.dias[k]??=[];const b=a.length;tog(a,d.d);save();redraw(`[data-d="${d.d}"]`);if(b===2&&a.length===3)toast(`Día cumplido. Racha: ${racha()}`);if(b===4&&a.length===5){fiesta();toast('¡Las 5 misiones de hoy!')}}
 else if(d.c){tog(S.cups,d.c);save();redraw(`[data-c="${d.c}"]`)}});
app.addEventListener('input',e=>{if(e.target.id==='lp')lp=+e.target.value;else if(e.target.id==='lk')lk=+e.target.value;else return;$('#lpv').textContent=lp;$('#lkv').textContent=String(lk).replace('.',',');$('#lout').innerHTML=lab()});
async function copiar(t,ok){try{await navigator.clipboard.writeText(t);toast(ok);return true}catch(e){toast('No pude copiar. Cópialo a mano: '+t.slice(0,24));return false}}
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.copy)copiar(d.copy,'Código copiado');
 else if(d.a!=null){const k=hoy(),a=S.quiz[k]??=[null,null,null];a[+d.j]=+d.a;qv=+d.j;if(!a.includes(null)){const m=S.dias[k]??=[];if(!m.includes('e'))m.push('e')}save();redraw('#quiz [data-q]')}
 else if(d.q!=null){qv=+d.q;redraw('#quiz button:not(:disabled)')}
 else if(d.m){S.muertes[d.m]++;S.ult=d.m;const k=hoy(),m=S.dias[k]??=[];if(!m.includes('c'))m.push('c');save();redraw(`[data-m="${d.m}"]`)}
 else if('undo'in d){if(S.ult&&S.muertes[S.ult]>0)S.muertes[S.ult]--;S.ult=null;save();render()}
 else if(d.r){ruta=d.r;$('#mapa').outerHTML=mapa();$(`[data-r="${d.r}"]`).focus({preventScroll:true})}
 else if(d.mo){mom=d.mo;$('#mapa').outerHTML=mapa();$(`[data-mo="${d.mo}"]`).focus({preventScroll:true})}
 else if(d.f){fi=d.f;redraw(`[data-f="${d.f}"]`)}
 else if('exp'in d)copiar(btoa(JSON.stringify(S)),'Código copiado. Pégalo en el otro dispositivo');
 else if('imp'in d){try{const o=JSON.parse(atob($('#imp').value.trim()));if(!Array.isArray(o.t))throw 0;S=clean(o);save();render();toast('Progreso cargado')}catch(err){toast('Ese código no es válido. Cópialo completo')}}});
/* al volver a la pestaña otro día, refresca la fecha */
let dia=hoy();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&hoy()!==dia){dia=hoy();qv=null;render()}});
render();
