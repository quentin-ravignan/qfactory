/* Animations de la version Classic : lumière du héros, atelier (une demande devient un projet),
   apparitions au défilement et halo des cartes. Chargé après site.js, qui lui prête ses données (QF).
   Rien ne tourne en version Matrix. */
(() => {
const {P, t, esc, reduce} = QF;

/* ---------- Atelier : demandes types, à partir de vrais projets ---------- */
/* a, b : les deux couleurs que prend la lumière du héros pendant ce projet. */
const DEMO = [
  {id:'surfrider', a:[.05,.42,1], b:[.1,.85,.85],
   fr:"Un site pour notre association, avec la qualité de l'eau en direct, une boutique et un espace membres.",
   en:'A website for our non-profit, with live water quality, a shop and a members area.',
   es:'Un sitio para nuestra asociación, con la calidad del agua en directo, una tienda y un espacio para socios.',
   pt:'Um site para nossa associação, com a qualidade da água ao vivo, uma loja e uma área de membros.'},
  {id:'roulettes', a:[.42,.12,1], b:[1,.12,.55],
   fr:'Un site pour notre club de skate, avec les inscriptions en ligne et un espace pour les familles.',
   en:'A website for our skate club, with online sign-up and an area for families.',
   es:'Un sitio para nuestro club de skate, con inscripciones en línea y un espacio para las familias.',
   pt:'Um site para nosso clube de skate, com inscrições on-line e uma área para as famílias.'},
  {id:'alab', a:[.08,.5,.3], b:[1,.62,.15],
   fr:"Un site pour notre cabinet, et un espace privé pour suivre nos projets et nos appels d'offres.",
   en:'A website for our consultancy, and a private space to track our projects and tenders.',
   es:'Un sitio para nuestra consultora y un espacio privado para seguir proyectos y licitaciones.',
   pt:'Um site para nossa consultoria e um espaço privado para acompanhar projetos e licitações.'},
  {id:'cocolove', a:[1,.32,.18], b:[1,.7,.2],
   fr:"Un site où l'on adopte un cocotier, on lui donne un nom et on le regarde grandir.",
   en:'A site where people adopt a coconut tree, name it and watch it grow.',
   es:'Un sitio para adoptar un cocotero, ponerle nombre y verlo crecer.',
   pt:'Um site para adotar um coqueiro, dar um nome a ele e vê-lo crescer.'}
].map((d) => ({...d, p: P.find((p) => p.id === d.id)})).filter((d) => d.p);
const UI = {
  fr:{ask:'Exemple de demande',pause:"Mettre l'animation en pause",play:"Relancer l'animation",pick:'Choisir un projet'},
  en:{ask:'Example request',pause:'Pause the animation',play:'Play the animation',pick:'Choose a project'},
  es:{ask:'Ejemplo de petición',pause:'Pausar la animación',play:'Reanudar la animación',pick:'Elegir un proyecto'},
  pt:{ask:'Exemplo de pedido',pause:'Pausar a animação',play:'Retomar a animação',pick:'Escolher um projeto'}
};
const studio = document.getElementById('studio');
let relight = () => {}, cur = 0, run = 0, paused = false, seen = true;
const tint = {a: [...DEMO[0].a], b: [...DEMO[0].b]};

function drawStudio(){
  studio.innerHTML =
    '<div class="st-chat"><small class="st-label"></small><p class="st-ask" aria-hidden="true"></p><ol class="st-steps" aria-hidden="true"></ol></div>' +
    '<div class="st-view"><div class="st-bar"><b></b><a target="_blank" rel="noopener"></a></div>' +
    '<div class="st-screen"><div class="st-skel" aria-hidden="true">' + '<i></i>'.repeat(7) + '</div><img alt="" width="1440" height="900"><span class="st-scan" aria-hidden="true"></span></div></div>' +
    '<div class="st-tabs" role="group"><button type="button" class="st-pause"></button>' +
    DEMO.map((d, i) => '<button type="button" data-i="' + i + '">' + esc(d.p.name) + '</button>').join('') + '</div>';
  studio.querySelector('.st-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.i) play(+b.dataset.i); else { paused = !paused; pauseLabel(); }
  });
}
function pauseLabel(){
  const b = studio.querySelector('.st-pause');
  b.setAttribute('aria-label', UI[QF.lang][paused ? 'play' : 'pause']);
  b.classList.toggle('off', paused); b.hidden = reduce;
}
/* Attente qui s'arrête en pause ou hors écran, et abandonne si un autre projet a démarré. */
const wait = (ms, my) => new Promise((ok, stop) => {
  let left = ms, was = performance.now();
  const id = setInterval(() => {
    if (my !== run) { clearInterval(id); stop(); return; }
    const now = performance.now(), gap = Math.min(250, now - was); was = now;
    if (!paused && seen && !document.hidden && (left -= gap) <= 0) { clearInterval(id); ok(); }
  }, 30);
});
async function play(i){
  const my = ++run, d = DEMO[cur = i], L = d.p[QF.lang] || d.p.en, $s = (q) => studio.querySelector(q);
  $s('.st-label').textContent = UI[QF.lang].ask;
  $s('.st-tabs').setAttribute('aria-label', UI[QF.lang].pick); pauseLabel();
  $s('.st-bar b').textContent = d.p.name;
  $s('.st-bar a').href = d.p.url; $s('.st-bar a').textContent = t('online');
  studio.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === i));
  $s('.st-steps').innerHTML = L.feat.slice(0, 4).map((f) => '<li>' + esc(f) + '</li>').join('');
  const ask = $s('.st-ask'), steps = [...studio.querySelectorAll('.st-steps li')], bones = [...studio.querySelectorAll('.st-skel i')], img = $s('.st-screen img');
  relight(); studio.classList.remove('done'); void studio.offsetWidth;
  img.src = d.p.img; img.alt = t('shotAlt') + d.p.name;
  if (reduce) { ask.textContent = d[QF.lang]; steps.forEach((s) => s.classList.add('ok')); studio.classList.add('done'); return; }
  bones.forEach((b) => b.classList.remove('on'));
  // Le texte entier est posé d'emblée, la partie non tapée est invisible : la hauteur ne bouge pas.
  const txt = d[QF.lang], on = document.createElement('span'), off = document.createElement('span');
  on.className = 'st-on'; off.className = 'st-off'; ask.replaceChildren(on, off);
  try {
    for (let k = 0; k < txt.length;) { const t0 = performance.now(); on.textContent = txt.slice(0, k); off.textContent = txt.slice(k); await wait(30, my); k += Math.max(2, Math.min(12, Math.round((performance.now() - t0)/16))); }
    on.textContent = txt; off.textContent = ''; await wait(300, my);
    for (let s = 0; s < steps.length; s++) {
      steps[s].classList.add('go'); bones[s*2]?.classList.add('on'); await wait(260, my);
      bones[s*2+1]?.classList.add('on'); await wait(260, my);
      steps[s].classList.replace('go', 'ok');
    }
    await img.decode().catch(() => {}); await wait(150, my);
    studio.classList.add('done'); await wait(5200, my);
    play((i + 1) % DEMO.length);
  } catch {}
}

/* ---------- Lumière du héros (WebGL, sinon le dégradé de pro.css) ---------- */
const FRAG = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 a,b;
void main(){vec2 u=gl_FragCoord.xy/r;float x=(u.x-.5)*r.x/r.y;vec3 c=vec3(0.);
for(int i=0;i<6;i++){float f=float(i);
float y=.36+.055*f+.10*sin(x*(1.1+f*.17)+t*.22+f*1.3)+.05*sin(x*2.7-t*.31+f*2.1)+(m.y-.5)*.05*f*exp(-3.*pow(x-(m.x-.5)*r.x/r.y,2.));
float d=u.y-y;float g=.0032/(abs(d)+.0035)+.16*exp(-max(d,0.)*5.5)*step(0.,d)+.16*exp(d*16.)*step(d,0.);
c+=mix(a,b,clamp(.5+.5*sin(x*1.4+f*.9+t*.15),0.,1.))*g*(.55-.05*f);}
c*=smoothstep(0.,.22,u.y)*smoothstep(1.,.55,u.y);c=1.-exp(-c*1.15);
c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/160.;gl_FragColor=vec4(c,1.);}`;
function light(){
  const cv = document.getElementById('aura'), gl = cv?.getContext('webgl', {antialias:false, alpha:false}); if (!gl) return () => {};
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return () => {};
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['r','t','m','a','b'].map((n) => [n, gl.getUniformLocation(pr, n)]));
  const mouse = [.5,.5], eased = [.5,.5]; let on = true, last = 0, frames = 0, spent = 0, still = reduce;
  addEventListener('pointermove', (e) => { mouse[0] = e.clientX/innerWidth; mouse[1] = 1 - e.clientY/innerHeight; }, {passive:true});
  const fit = () => { const k = Math.min(1, 1100/Math.max(1, cv.clientWidth)); cv.width = Math.max(1, cv.clientWidth*k); cv.height = Math.max(1, cv.clientHeight*k); gl.viewport(0, 0, cv.width, cv.height); };
  const draw = (ts) => {
    const d = DEMO[cur], k = still ? 1 : .035;
    for (const c of ['a','b']) for (let i = 0; i < 3; i++) tint[c][i] += (d[c][i] - tint[c][i])*k;
    for (let i = 0; i < 2; i++) eased[i] += (mouse[i] - eased[i])*.05;
    gl.uniform2f(U.r, cv.width, cv.height); gl.uniform1f(U.t, ts/1000); gl.uniform2fv(U.m, eased); gl.uniform3fv(U.a, tint.a); gl.uniform3fv(U.b, tint.b);
    gl.drawArrays(gl.TRIANGLES, 0, 3); cv.classList.add('on');
  };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(cv);
  new ResizeObserver(() => { fit(); if (QF.pro) draw(last || 4000); }).observe(cv);
  // Machine trop lente pour suivre : la lumière devient une image fixe, redessinée à chaque projet.
  const loop = (ts) => {
    if (QF.pro && on && !document.hidden) {
      const gap = ts - last;
      if (gap > 30) {
        if (last && gap < 1000 && ++frames > 10) { spent += gap; if (frames === 50 && spent/40 > 75) { still = true; return; } if (frames === 50) { frames = 10; spent = 0; } }
        last = ts; draw(ts);
      }
    }
    requestAnimationFrame(loop);
  };
  if (!still) requestAnimationFrame(loop);
  return () => { if (QF.pro && still) draw(last || 4000); };
}

/* ---------- Titre : les mots arrivent l'un après l'autre ---------- */
function title(){
  const h = document.getElementById('h1'); if (!h || !QF.pro) return;
  h.innerHTML = h.textContent.split(' ').map((w, i) => '<span class="w" style="--i:' + i + '">' + esc(w) + '</span>').join(' ');
}

/* ---------- Apparitions au défilement ---------- */
const RISE = '.band .head,.choice h2,.panel,.svc article,.strip a,.proj .vis,.proj>div:last-child,.why article,.stk-h,.stk,.who>*,.track li,.tile,.audit,.brief>*,.stats>div,.top>.wrap>h2,.top>.wrap>.lede,.top>.wrap>h3';
const io = new IntersectionObserver((es) => {
  es.filter((e) => e.isIntersecting).forEach((e, i) => { e.target.style.setProperty('--d', Math.min(i, 8)*70 + 'ms'); e.target.classList.add('in'); io.unobserve(e.target); });
}, {rootMargin:'0px 0px -7% 0px'});
function rise(){
  if (!QF.pro || reduce) return;
  document.querySelectorAll(RISE).forEach((el) => { if (!el.classList.contains('rise')) { el.classList.add('rise'); io.observe(el); } });
}
/* Contenu redessiné (langue, filtre) : il apparaît directement s'il est déjà à l'écran. */
document.getElementById('chips')?.addEventListener('click', (e) => { if (e.target.closest('[data-c]')) rise(); });

/* ---------- Halo des cartes et inclinaison des captures ---------- */
if (!reduce && matchMedia('(hover:hover)').matches) {
  let tilted = null;
  document.addEventListener('pointermove', (e) => {
    if (!QF.pro) return;
    const card = e.target.closest?.('.svc article,.needs label,.tile,.why article');
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--x', e.clientX - r.left + 'px'); card.style.setProperty('--y', e.clientY - r.top + 'px'); }
    const shot = e.target.closest?.('.proj .shot');
    if (tilted && tilted !== shot) tilted.style.transform = '';
    if (shot) { const r = shot.getBoundingClientRect(); shot.style.transform = 'perspective(1100px) rotateX(' + (.5 - (e.clientY - r.top)/r.height)*7 + 'deg) rotateY(' + ((e.clientX - r.left)/r.width - .5)*7 + 'deg)'; }
    tilted = shot;
  }, {passive:true});
}

/* ---------- Départ, langue et changement de style ---------- */
if (studio) { drawStudio(); relight = light(); new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(studio); }
function start(){ if (!QF.pro) { run++; return; } title(); rise(); if (studio) play(cur) }
document.getElementById('look')?.addEventListener('change', start);
document.getElementById('lang')?.addEventListener('change', start);
start();
})();
