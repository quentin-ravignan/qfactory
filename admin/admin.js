/* Q Factory · espace admin de prospection
   ---------------------------------------------------------------------------
   Connexion : Google (Google Identity Services, une seule fenêtre).
   Données : un Google Sheet « Q Factory — Prospection » créé dans le Drive de la
   première personne qui se connecte. Rien de privé n'est stocké dans ce dépôt public.
   Les emails partent par Gmail (fenêtre de rédaction pré-remplie).
   Démo : admin/?demo affiche des données fictives, sans compte Google.

   Mise en route (une fois) :
   1. https://console.cloud.google.com/apis/credentials → Créer des identifiants
      → ID client OAuth → Application Web.
   2. Origines JavaScript autorisées : https://quentin-ravignan.github.io
      (et http://localhost:8772 pour les tests).
   3. Activer « Google Sheets API » et « Google Drive API » dans le même projet.
   4. Écran de consentement : rester en « Test » et ajouter les adresses de l'équipe.
   5. Coller l'ID client dans googleClientId ci-dessous. */
(function () {
const CONFIG = {
  googleClientId: '477347288062-9mknbcohnjdjk9ptfkv0ltr9thprvfsh.apps.googleusercontent.com',
  /* ID du Google Sheet partagé (dans son adresse). Vide = chaque compte crée le sien. */
  sheetId: '',
  sheetName: 'Q Factory — Prospection',
  /* SHA-256 des adresses autorisées, en minuscules (les adresses ne sont pas publiées).
     Pour ajouter quelqu'un : printf '%s' 'nom@exemple.com' | sha256sum */
  allowedHashes: [
    '26ac46e01744e1b6a6fab6911bdde6528d22635a28805a378884e604a627e38a',
    '411f1e5a99a47ca0ca236dcd39dcb8f576d0922ca54426afc31dac6ca5e1f683'
  ]
};
const COLS = ['id','company','siren','sector','naf','staff','address','need','pitch','priority','status','owner','next','website','phone','email','notes','source','added'];
const STATUS = ['À contacter','Contacté','RDV','Devis envoyé','Gagné','Perdu'];
const TEAM = ['Quentin','Benoit','Thomas','Love','Ben'];
const LABEL = {company:'Entreprise',siren:'SIREN',sector:'Secteur',naf:'Code NAF',staff:'Salariés',address:'Adresse',need:'Besoin',pitch:'Idée de proposition',priority:'Priorité',status:'Statut',owner:'Suivi par',next:'Prochaine action',website:'Site web',phone:'Téléphone',email:'Email',notes:'Notes',source:'Fiche officielle',added:'Ajouté le'};
const SCOPES = 'openid email profile https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/spreadsheets';
const KEY = 'qf-admin', SHEET_KEY = 'qf-admin-sheet';
const SH = 'https://sheets.googleapis.com/v4/spreadsheets/';
const demo = /[?&]demo\b/.test(location.search);
const app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => new Date().toISOString().slice(0,10);

/* ---------------- session Google ---------------- */
function session(){ try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.exp > Date.now()) return s; } catch {} return null; }
async function allowed(email){
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode((email || '').trim().toLowerCase()));
  return CONFIG.allowedHashes.includes([...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2,'0')).join(''));
}
function loadGIS(){ return new Promise((res, rej) => { if (window.google?.accounts?.oauth2) return res(); const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.onload = res; s.onerror = () => rej(new Error('La connexion Google ne se charge pas.')); document.head.appendChild(s); }); }
function signIn(){
  return new Promise(async (resolve, reject) => {
    try {
      await loadGIS();
      let got = false;
      const client = google.accounts.oauth2.initTokenClient({
        client_id: CONFIG.googleClientId, scope: SCOPES, prompt: '',
        callback: async (r) => {
          got = true;
          if (r.error) return reject(new Error(r.error_description || r.error));
          try {
            const info = await (await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {headers:{Authorization:'Bearer ' + r.access_token}})).json();
            if (!info.email || info.email_verified === false) throw new Error('Adresse Google non vérifiée.');
            if (!(await allowed(info.email))) throw new Error('Ce compte Google (' + info.email + ") n'a pas accès à l'espace admin.");
            if (!google.accounts.oauth2.hasGrantedAllScopes(r, 'https://www.googleapis.com/auth/drive.file')) throw new Error('Cochez la case Google Drive pour que les prospects puissent être enregistrés.');
            const s = {email: info.email, name: info.name, token: r.access_token, exp: Date.now() + ((r.expires_in || 3600) - 60) * 1000};
            localStorage.setItem(KEY, JSON.stringify(s)); resolve(s);
          } catch (e) { reject(e); }
        },
        // Chrome can report the popup as closed just before the token arrives: give the callback a few seconds.
        error_callback: (e) => e.type === 'popup_closed'
          ? setTimeout(() => { if (!got) reject(new Error('Fenêtre Google fermée avant la fin. Réessayez.')); }, 8000)
          : reject(new Error('Fenêtre Google bloquée par le navigateur. Autorisez les fenêtres pop-up pour ce site.'))
      });
      client.requestAccessToken();
    } catch (e) { reject(e); }
  });
}
function signOut(){ localStorage.removeItem(KEY); location.reload(); }
async function api(url, opts = {}){
  const s = session(); if (!s) { const e = new Error('Session expirée, reconnectez-vous.'); e.code = 'auth'; throw e; }
  const r = await fetch(url, {...opts, headers:{Authorization:'Bearer ' + s.token, 'Content-Type':'application/json'}});
  if (r.status === 401) { localStorage.removeItem(KEY); const e = new Error('Session expirée, reconnectez-vous.'); e.code = 'auth'; throw e; }
  if (!r.ok) { const e = new Error('Erreur Google ' + r.status + ' : ' + (await r.text()).slice(0,200)); e.status = r.status; throw e; }
  return r.json();
}

/* ---------------- stockage : Google Sheet ---------------- */
const Store = {
  rows: [], sheetId: null,
  async init(){
    if (demo) { this.rows = DEMO(); return; }
    let id = CONFIG.sheetId || localStorage.getItem(SHEET_KEY);
    if (id) { try { await api(SH + id + '?fields=spreadsheetId'); } catch (e) { if (e.code === 'auth') throw e; if (CONFIG.sheetId) throw new Error("Ce compte ne peut pas encore ouvrir le Sheet partagé : demandez qu'on vous l'ouvre avec le bouton « Partager »."); id = null; } }
    if (!id) {
      const q = encodeURIComponent("name='" + CONFIG.sheetName + "' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false");
      const found = await api('https://www.googleapis.com/drive/v3/files?q=' + q + '&fields=files(id)');
      if (found.files?.length) id = found.files[0].id;
      else {
        id = (await api(SH, {method:'POST', body: JSON.stringify({properties:{title:CONFIG.sheetName}, sheets:[{properties:{title:'Prospects', gridProperties:{frozenRowCount:1}}}]})})).spreadsheetId;
        await api(SH + id + '/values/Prospects!A1?valueInputOption=RAW', {method:'PUT', body: JSON.stringify({values:[COLS]})});
      }
    }
    localStorage.setItem(SHEET_KEY, id); this.sheetId = id;
    const v = (await api(SH + id + '/values/Prospects!A1:Z')).values || [];
    const head = v[0] || COLS;
    this.rows = v.slice(1).map((r) => Object.fromEntries(head.map((h,k) => [h, r[k] ?? '']))).filter((o) => o.id);
  },
  line: (o) => COLS.map((c) => String(o[c] ?? '')),
  async addMany(list){
    if (!list.length) return;
    if (!demo) await api(SH + this.sheetId + '/values/Prospects!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS', {method:'POST', body: JSON.stringify({values: list.map(this.line)})});
    this.rows.push(...list);
  },
  async save(o){
    const i = this.rows.findIndex((x) => x.id === o.id);
    if (i < 0) return this.addMany([o]);
    if (!demo) await api(SH + this.sheetId + '/values/' + encodeURIComponent('Prospects!A' + (i + 2)) + '?valueInputOption=RAW', {method:'PUT', body: JSON.stringify({values:[this.line(o)]})});
    this.rows[i] = o;
  },
  async share(email){
    return api('https://www.googleapis.com/drive/v3/files/' + this.sheetId + '/permissions?sendNotificationEmail=true', {method:'POST', body: JSON.stringify({role:'writer', type:'user', emailAddress: email.trim()})});
  },
  get url(){ return this.sheetId ? 'https://docs.google.com/spreadsheets/d/' + this.sheetId : ''; }
};

/* ---------------- écran de connexion ---------------- */
function loginView(err){
  const ready = !!CONFIG.googleClientId;
  app.innerHTML = '<main class="login"><div class="card"><p class="prompt">accès réservé</p><h1>Q Factory · Admin</h1>' +
    '<p>Suivi des prospects et des clients de l\'équipe. Connectez-vous avec votre compte Google.</p>' +
    (ready ? '<button class="btn main" id="go" type="button">Se connecter avec Google</button>' : '<p class="err">La connexion Google n\'est pas encore configurée (ID client OAuth à renseigner dans admin.js).</p>') +
    ' <a class="btn" href="?demo">Voir la démo</a>' + (err ? '<p class="err" role="alert">' + esc(err) + '</p>' : '') +
    '<p class="note">Les données sont enregistrées dans un Google Sheet de votre Drive, jamais sur ce site public.</p></div></main>';
  document.getElementById('go')?.addEventListener('click', async () => {
    try { await signIn(); start(); } catch (e) { loginView(e.message); }
  });
}

/* ---------------- tableau de bord ---------------- */
const F = {q:'', status:'', prio:'', sector:'', owner:''};
function filtered(){
  const q = F.q.toLowerCase();
  return Store.rows.filter((o) => (!F.status || o.status === F.status) && (!F.prio || o.priority === F.prio) && (!F.sector || o.sector === F.sector) && (!F.owner || o.owner === F.owner) &&
    (!q || [o.company,o.sector,o.need,o.address,o.notes,o.owner].join(' ').toLowerCase().includes(q)))
    .sort((a,b) => (a.next || '9999').localeCompare(b.next || '9999') || a.priority.localeCompare(b.priority) || a.company.localeCompare(b.company));
}
const opts = (list, cur, empty) => (empty ? '<option value="">' + empty + '</option>' : '') + list.map((x) => '<option' + (x === cur ? ' selected' : '') + '>' + esc(x) + '</option>').join('');
const gmail = (o) => 'https://mail.google.com/mail/?view=cm&fs=1' + (o.email ? '&to=' + encodeURIComponent(o.email) : '') +
  '&su=' + encodeURIComponent(o.company + ' × Q Factory : ' + o.need.toLowerCase()) +
  '&body=' + encodeURIComponent('Bonjour,\n\nNous sommes Q Factory, une petite équipe basée près de chez vous qui crée des sites et des applications sur mesure pour les PME.\n\n' + o.pitch + '\n\nSeriez-vous disponible pour un échange de 20 minutes cette semaine ?\n\nBien à vous,\nL\'équipe Q Factory');
const searchUrl = (o) => 'https://www.google.com/search?q=' + encodeURIComponent(o.company + ' Bagnolet');

function shell(){
  const s = session();
  app.innerHTML = '<header class="top"><div class="wrap"><span class="brand">Q Factory <small>/ admin</small></span>' +
    (demo ? '<span class="demo">DÉMO · données fictives</span>' : '<span class="who">' + esc(s?.email || '') + '</span>') +
    (Store.url ? '<a class="btn sm" href="' + Store.url + '" target="_blank" rel="noopener">Google Sheet ↗</a><button class="btn sm" id="share" type="button">Partager</button>' : '') +
    '<a class="btn sm" href="../index.html">Site</a>' + (demo ? '<a class="btn sm" href="./">Connexion</a>' : '<button class="btn sm" id="out" type="button">Déconnexion</button>') + '</div></header>' +
    '<main class="wrap"><div class="kpis" id="kpis"></div>' +
    '<div class="tools"><input type="search" id="q" placeholder="Rechercher une entreprise, un secteur, une note…" aria-label="Rechercher">' +
    '<select id="fPrio" aria-label="Priorité"><option value="">Toutes priorités</option><option>A</option><option>B</option><option>C</option></select>' +
    '<select id="fSector" aria-label="Secteur"></select><select id="fOwner" aria-label="Suivi par"></select>' +
    '<button class="btn main" id="add" type="button">+ Prospect</button><label class="btn" for="imp">Importer CSV / JSON</label><input type="file" id="imp" accept=".csv,.json" hidden></div>' +
    '<p class="count" id="count" aria-live="polite"></p><div id="list"></div><p class="err" id="msg" role="alert"></p></main>';
  const on = (id, ev, fn) => document.getElementById(id)?.addEventListener(ev, fn);
  on('out','click', signOut);
  on('q','input', (e) => { F.q = e.target.value; render(); });
  on('fPrio','change', (e) => { F.prio = e.target.value; render(); });
  on('fSector','change', (e) => { F.sector = e.target.value; render(); });
  on('fOwner','change', (e) => { F.owner = e.target.value; render(); });
  on('add','click', () => edit({id:'p' + Date.now().toString(36), company:'', priority:'B', status:'À contacter', added: today(), need:'', pitch:''}, true));
  on('imp','change', (e) => importFile(e.target.files[0]));
  on('share','click', async () => {
    const m = prompt("Adresse Google de la personne à qui ouvrir le Sheet (elle doit aussi être autorisée dans admin.js) :"); if (!m) return;
    try { await Store.share(m); alert('Accès donné à ' + m + '.'); } catch (e) { fail(e); }
  });
  render();
}
function render(){
  const all = Store.rows, list = filtered();
  const sectors = [...new Set(all.map((o) => o.sector).filter(Boolean))].sort();
  document.getElementById('fSector').innerHTML = opts(sectors, F.sector, 'Tous secteurs');
  document.getElementById('fOwner').innerHTML = opts(TEAM, F.owner, 'Toute l\'équipe');
  document.getElementById('kpis').innerHTML = ['', ...STATUS].map((st) => '<button type="button" data-st="' + esc(st) + '" aria-pressed="' + (F.status === st) + '"><b>' + (st ? all.filter((o) => o.status === st).length : all.length) + '</b><span>' + (st || 'Tous') + '</span></button>').join('');
  document.querySelectorAll('#kpis [data-st]').forEach((b) => b.onclick = () => { F.status = b.dataset.st; render(); });
  document.getElementById('count').textContent = list.length + ' prospect' + (list.length > 1 ? 's' : '') + ' affiché' + (list.length > 1 ? 's' : '');
  const t = today();
  document.getElementById('list').innerHTML = !list.length ? '<p class="empty">Aucun prospect. Importez la liste ou ajoutez-en un.</p>' :
    '<table class="tbl"><thead><tr><th>Prio</th><th>Entreprise</th><th>Besoin</th><th>Statut</th><th>Suivi par</th><th>Prochaine action</th><th>Actions</th></tr></thead><tbody>' +
    list.map((o) => '<tr><td><span class="pr ' + esc(o.priority) + '" title="Priorité ' + esc(o.priority) + '">' + esc(o.priority) + '</span></td>' +
      '<td class="co"><button type="button" data-open="' + esc(o.id) + '">' + esc(o.company) + '</button><span class="sub">' + esc(o.sector) + (o.staff ? ' · ' + esc(o.staff) + ' salariés' : '') + '</span></td>' +
      '<td>' + esc(o.need) + '</td>' +
      '<td><select class="st" data-st-id="' + esc(o.id) + '" aria-label="Statut de ' + esc(o.company) + '">' + opts(STATUS, o.status) + '</select></td>' +
      '<td><select class="st" data-ow-id="' + esc(o.id) + '" aria-label="Suivi de ' + esc(o.company) + '">' + opts(TEAM, o.owner, '—') + '</select></td>' +
      '<td' + (o.next && o.next < t && !['Gagné','Perdu'].includes(o.status) ? ' class="late"' : '') + '>' + esc(o.next || '—') + '</td>' +
      '<td><div class="acts"><a class="btn sm" href="' + gmail(o) + '" target="_blank" rel="noopener" title="Écrire avec Gmail">Gmail</a>' +
      '<a class="btn sm" href="' + searchUrl(o) + '" target="_blank" rel="noopener" title="Chercher le site et le contact">Chercher</a>' +
      (o.source ? '<a class="btn sm" href="' + esc(o.source) + '" target="_blank" rel="noopener" title="Fiche officielle">Fiche</a>' : '') + '</div></td></tr>').join('') + '</tbody></table>';
  document.querySelectorAll('[data-open]').forEach((b) => b.onclick = () => edit({...Store.rows.find((o) => o.id === b.dataset.open)}));
  document.querySelectorAll('[data-st-id]').forEach((s) => s.onchange = () => patch(s.dataset.stId, {status: s.value}));
  document.querySelectorAll('[data-ow-id]').forEach((s) => s.onchange = () => patch(s.dataset.owId, {owner: s.value}));
}
async function patch(id, change){
  const o = {...Store.rows.find((x) => x.id === id), ...change};
  try { await Store.save(o); render(); } catch (e) { fail(e); }
}
function fail(e){ if (e.code === 'auth') return loginView(e.message); document.getElementById('msg').textContent = e.message; }

/* ---------------- fiche prospect ---------------- */
function edit(o, isNew){
  const dlg = document.getElementById('dlg'), f = document.getElementById('dlgForm');
  const field = (k, type, full) => '<label' + (full ? ' class="full"' : '') + '>' + LABEL[k] +
    (k === 'status' ? '<select name="status">' + opts(STATUS, o.status) + '</select>' :
     k === 'owner' ? '<select name="owner">' + opts(TEAM, o.owner, '—') + '</select>' :
     k === 'priority' ? '<select name="priority">' + opts(['A','B','C'], o.priority) + '</select>' :
     type === 'area' ? '<textarea name="' + k + '">' + esc(o[k]) + '</textarea>' :
     '<input name="' + k + '" type="' + (type || 'text') + '" value="' + esc(o[k]) + '"' + (k === 'company' ? ' required' : '') + '>') + '</label>';
  f.innerHTML = '<p class="prompt">' + (isNew ? 'nouveau prospect' : 'fiche prospect') + '</p><h2>' + esc(o.company || 'Nouveau prospect') + '</h2>' +
    (o.pitch ? '<div class="pitch"><b>Idée :</b> ' + esc(o.pitch) + '</div>' : '') +
    '<div class="grid">' + field('company','text',true) + field('status') + field('priority') + field('owner') + field('next','date') +
    field('website','url') + field('phone','tel') + field('email','email') + field('sector') + field('need','text',true) + field('pitch','area',true) + field('notes','area',true) +
    field('address','text',true) + '</div>' +
    '<div class="foot">' + (o.source ? '<a class="btn" href="' + esc(o.source) + '" target="_blank" rel="noopener">Fiche officielle ↗</a>' : '') +
    (o.company ? '<a class="btn" href="' + gmail(o) + '" target="_blank" rel="noopener">Écrire avec Gmail ↗</a>' : '') +
    '<button class="btn" value="cancel" type="submit" formnovalidate>Annuler</button><button class="btn main" value="ok" type="submit">Enregistrer</button></div>';
  dlg.showModal();
  dlg.onclose = async () => {
    if (dlg.returnValue !== 'ok') return;
    const data = Object.fromEntries(new FormData(f));
    try { await Store.save({...o, ...data}); render(); } catch (e) { fail(e); }
  };
}

/* ---------------- import ---------------- */
function parseCSV(text){
  text = text.replace(/^﻿/, '');
  const sep = (text.split('\n')[0].match(/;/g) || []).length >= (text.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i+1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true; else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = rows.shift().map((h) => h.trim());
  return rows.filter((r) => r.some(Boolean)).map((r) => Object.fromEntries(head.map((h,k) => [h, r[k] ?? ''])));
}
async function importFile(file){
  if (!file) return;
  try {
    const text = await file.text();
    const list = (file.name.endsWith('.json') ? JSON.parse(text) : parseCSV(text)).map((o) => ({...o, id: o.id || o.siren || 'p' + Math.random().toString(36).slice(2,8), status: o.status || 'À contacter', priority: o.priority || 'B', added: o.added || today()}));
    const have = new Set(Store.rows.map((o) => o.id));
    const fresh = list.filter((o) => o.company && !have.has(o.id));
    await Store.addMany(fresh);
    render();
    document.getElementById('msg').textContent = fresh.length + ' prospect(s) ajouté(s), ' + (list.length - fresh.length) + ' déjà présent(s) ou incomplet(s).';
  } catch (e) { fail(e); }
}

/* ---------------- démo ---------------- */
function DEMO(){
  const d = [
    ['Boulangerie du Plateau','Boulangerie / alimentaire','10 à 19','Site + précommande','A','RDV','Quentin'],
    ['Bâtiments Est Rénovation','BTP / artisans','20 à 49','App interne chantiers','A','Contacté','Benoit'],
    ['Net & Clean Services','Nettoyage / sécurité','50 à 99','App interne planning agents','A','À contacter',''],
    ['Cabinet Conseil Gallieni','Juridique / comptabilité','10 à 19','Espace client + IA documents','A','Devis envoyé','Quentin'],
    ['Garage des Coutures','Garage / auto-moto','6 à 9','Prise de RDV + devis','C','À contacter',''],
    ['Compagnie de danse Exemple','Culture / sport / association','6 à 9','Site + adhésions en ligne','B','Gagné','Love']
  ];
  return d.map(([company,sector,staff,need,priority,status,owner], i) => ({id:'demo' + i, company, sector, staff, need, priority, status, owner, next: i < 3 ? today() : '', pitch:'Exemple fictif : ' + need.toLowerCase() + ' adapté à cette entreprise.', address:'Bagnolet (exemple)', source:'', added: today()}));
}

/* ---------------- démarrage ---------------- */
async function start(){
  if (!demo && !session()) return loginView();
  app.innerHTML = '<p class="boot">Ouverture du Google Sheet…</p>';
  try { await Store.init(); shell(); } catch (e) { e.code === 'auth' ? loginView(e.message) : loginView(e.message); }
}
start();
})();
