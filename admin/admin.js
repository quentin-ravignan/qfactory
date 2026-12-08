/* Q Factory · espace admin de prospection
   ---------------------------------------------------------------------------
   Connexion : Google (Google Identity Services, une seule fenêtre).
   Données : un Google Sheet « Q Factory — Prospection » créé dans le Drive de la
   première personne qui se connecte. Rien de privé n'est stocké dans ce dépôt public.
   Deux pipelines, un onglet du Sheet chacun :
   - « Prospects » : PME de Bagnolet pour Q Factory (emails rédigés à la main dans Gmail) ;
   - « Tattevin » : vignerons pour l'app Tattevin, avec séquence d'emails automatiques.
     Les envois partent d'un script Google Apps Script attaché au Sheet
     (admin/tattevin-mailer.gs), qui lit les onglets « Modèles » et « Réglages ».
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
    '411f1e5a99a47ca0ca236dcd39dcb8f576d0922ca54426afc31dac6ca5e1f683'
  ]
};
const TEAM = ['Quentin','Benoit','Thomas','Love','Ben'];
const PIPES = {
  qf: {
    tab: 'Prospects', title: 'Q Factory', sub: 'PME de Bagnolet',
    cols: ['id','company','siren','sector','naf','staff','address','need','pitch','priority','status','owner','next','website','phone','email','notes','source','added'],
    status: ['À contacter','Contacté','RDV','Devis envoyé','Gagné','Perdu'],
    group: 'sector', groupLabel: 'Tous secteurs'
  },
  tv: {
    tab: 'Tattevin', title: 'Tattevin', sub: 'Vignerons',
    cols: ['id','company','enseigne','siren','naf','staff','address','cp','commune','dept','region','contact','role','priority','status','owner','next','website','phone','email','seq','step','lastSent','optout','notes','source','added'],
    status: ['À contacter','Contacté','Répondu','Démo','Essai','Client','Perdu'],
    group: 'region', groupLabel: 'Toutes régions', seq: true
  }
};
const CLOSED = ['Gagné','Perdu','Client'];
const LABEL = {company:'Entreprise',enseigne:'Enseigne / domaine',siren:'SIREN',sector:'Secteur',naf:'Activité',staff:'Salariés',address:'Adresse',cp:'Code postal',commune:'Commune',dept:'Département',region:'Région',contact:'Dirigeant',role:'Fonction',need:'Besoin',pitch:'Idée de proposition',priority:'Priorité',status:'Statut',owner:'Suivi par',next:'Prochaine action',website:'Site web',phone:'Téléphone',email:'Email',seq:'Séquence auto',step:'Emails envoyés',lastSent:'Dernier envoi',optout:'Désinscrit le',notes:'Notes',source:'Fiche officielle',added:'Ajouté le'};
/* Onglets créés pour la séquence Tattevin : modèles d'emails et réglages lus par le script d'envoi. */
const MODELES = [
  ['etape','delai_jours','objet','message'],
  ['1','0','{{domaine}} : votre caisse de caveau et de salon, en plus simple',
   'Bonjour{{ contact}},\n\nJe vous écris car {{domaine}} vend sûrement au caveau et sur les salons. Tattevin est une application de caisse pensée pour les vignerons : ventes au caveau et en salon, stock par cuvée, notes de dégustation et suivi des clients, sur téléphone ou tablette, même sans réseau.\n\nVous pouvez l\'essayer tout de suite, sans compte : {{lien_demo}}\n\nSi cela vous parle, je vous la montre en 15 minutes, au moment qui vous arrange.\n\nBien cordialement,\nL\'équipe Tattevin\n{{expediteur}}\n\n—\nVous recevez ce message car {{domaine}} est une exploitation viticole inscrite au registre officiel des entreprises. Pour ne plus rien recevoir : {{desinscription}}'],
  ['2','4','Re : {{domaine}} et Tattevin',
   'Bonjour{{ contact}},\n\nJe me permets de revenir vers vous. En salon, les vignerons qui utilisent Tattevin encaissent en deux gestes, et le stock de chaque cuvée se met à jour tout seul : plus de carnet à recopier le soir.\n\nLa démo est ici : {{lien_demo}}\n\nUn appel de 15 minutes cette semaine ?\n\nBien cordialement,\nL\'équipe Tattevin\n\n—\nPour ne plus rien recevoir : {{desinscription}}'],
  ['3','10','Dernier message pour {{domaine}}',
   'Bonjour{{ contact}},\n\nC\'est mon dernier message : je ne veux pas encombrer votre boîte. Si un jour vous cherchez une caisse simple pour le caveau et les salons, répondez simplement à ce mail.\n\nBonnes vendanges et bonnes ventes !\nL\'équipe Tattevin\n\n—\nPour ne plus rien recevoir : {{desinscription}}']
];
const REGLAGES = [
  ['reglage','valeur','explication'],
  ['actif','Non','Oui = le script envoie les emails de la séquence (jours ouvrés, 9 h – 18 h).'],
  ['expediteur','contact@tattevin.app','Adresse d\'envoi : doit être ajoutée dans Gmail, Paramètres → Comptes → « Envoyer des e-mails en tant que ».'],
  ['nom_expediteur','Tattevin','Nom affiché chez le destinataire.'],
  ['max_par_jour','50','Gmail perso : 100 destinataires par jour au maximum. Commencez bas pour ne pas finir en spam.'],
  ['lien_demo','https://quentin-ravignan.github.io/tattevin/','Lien envoyé dans les emails.'],
  ['lien_desinscription','','Rempli par le script lors de son installation (setup).']
];
const SCOPES = 'openid email profile https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/spreadsheets';
const KEY = 'qf-admin', SHEET_KEY = 'qf-admin-sheet', PIPE_KEY = 'qf-admin-pipe';
const SH = 'https://sheets.googleapis.com/v4/spreadsheets/';
const PAGE = 100;
const demo = /[?&]demo\b/.test(location.search);
const app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => new Date().toISOString().slice(0,10);
const colA1 = (n) => { let s = ''; n++; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = (n - m - 1) / 26; } return s; };
let pipeKey = localStorage.getItem(PIPE_KEY) === 'tv' ? 'tv' : 'qf';
const P = () => PIPES[pipeKey];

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
  rows: [], heads: {}, sheetId: null,
  async init(){
    if (demo) { this.rows = DEMO[pipeKey](); return; }
    let id = CONFIG.sheetId || localStorage.getItem(SHEET_KEY);
    if (id) { try { await api(SH + id + '?fields=spreadsheetId'); } catch (e) { if (e.code === 'auth') throw e; if (CONFIG.sheetId) throw new Error("Ce compte ne peut pas encore ouvrir le Sheet partagé : demandez qu'on vous l'ouvre avec le bouton « Partager »."); id = null; } }
    if (!id) {
      const q = encodeURIComponent("name='" + CONFIG.sheetName + "' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false");
      const found = await api('https://www.googleapis.com/drive/v3/files?q=' + q + '&fields=files(id)');
      if (found.files?.length) id = found.files[0].id;
      else id = (await api(SH, {method:'POST', body: JSON.stringify({properties:{title:CONFIG.sheetName}})})).spreadsheetId;
    }
    localStorage.setItem(SHEET_KEY, id); this.sheetId = id;
    await this.ensureTabs();
    await this.load();
  },
  /* Crée les onglets manquants avec leur ligne d'en-tête. */
  async ensureTabs(){
    const meta = await api(SH + this.sheetId + '?fields=sheets.properties(title,sheetId)');
    const have = new Set(meta.sheets.map((s) => s.properties.title));
    const want = [[PIPES.qf.tab, [PIPES.qf.cols]], [PIPES.tv.tab, [PIPES.tv.cols]], ['Modèles', MODELES], ['Réglages', REGLAGES]];
    const missing = want.filter(([t]) => !have.has(t));
    if (!missing.length) return;
    await api(SH + this.sheetId + ':batchUpdate', {method:'POST', body: JSON.stringify({requests: missing.map(([title]) => ({addSheet:{properties:{title, gridProperties:{frozenRowCount:1}}}}))})});
    // Onglet vide créé avec le fichier (« Feuille 1 » / « Sheet1 ») : on le retire s'il ne sert à rien.
    const blank = meta.sheets.find((s) => /^(Feuille|Sheet)\s?1$/.test(s.properties.title));
    if (blank && !have.has(PIPES.qf.tab)) { try { await api(SH + this.sheetId + ':batchUpdate', {method:'POST', body: JSON.stringify({requests:[{deleteSheet:{sheetId: blank.properties.sheetId}}]})}); } catch {} }
    await api(SH + this.sheetId + '/values:batchUpdate', {method:'POST', body: JSON.stringify({valueInputOption:'RAW', data: missing.map(([t, values]) => ({range: "'" + t + "'!A1", values}))})});
  },
  async load(){
    if (demo) { this.rows = DEMO[pipeKey](); return; }
    const p = P();
    const v = (await api(SH + this.sheetId + '/values/' + encodeURIComponent("'" + p.tab + "'!A1:" + colA1(p.cols.length + 5)))).values || [];
    const head = v[0]?.length ? v[0] : p.cols;
    this.heads[pipeKey] = head;
    this.rows = v.slice(1).map((r, k) => ({...Object.fromEntries(head.map((h,j) => [h, r[j] ?? ''])), _row: k + 2})).filter((o) => o.id);
  },
  line: (o) => (Store.heads[pipeKey] || P().cols).map((c) => String(o[c] ?? '')),
  async addMany(list, progress){
    if (!list.length) return;
    const base = this.rows.reduce((m, o) => Math.max(m, o._row || 0), 1);
    if (!demo) for (let i = 0; i < list.length; i += 1000) {
      await api(SH + this.sheetId + '/values/' + encodeURIComponent("'" + P().tab + "'!A1") + ':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS', {method:'POST', body: JSON.stringify({values: list.slice(i, i + 1000).map(this.line)})});
      progress?.(Math.min(i + 1000, list.length), list.length);
    }
    list.forEach((o, k) => { o._row = base + k + 1; this.rows.push(o); });
  },
  /* Écrit seulement les cases modifiées : le script d'envoi écrit aussi dans le Sheet
     (étape, date d'envoi), il ne faut pas écraser ses valeurs avec une copie ancienne. */
  async patch(list){
    const head = this.heads[pipeKey] || P().cols;
    const data = [];
    for (const {o, change} of list) for (const [k, val] of Object.entries(change)) {
      const j = head.indexOf(k); if (j < 0 || !o._row) continue;
      data.push({range: "'" + P().tab + "'!" + colA1(j) + o._row, values: [[String(val ?? '')]]});
    }
    if (!demo) for (let i = 0; i < data.length; i += 5000) await api(SH + this.sheetId + '/values:batchUpdate', {method:'POST', body: JSON.stringify({valueInputOption:'RAW', data: data.slice(i, i + 5000)})});
    for (const {o, change} of list) Object.assign(o, change);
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
const F = {q:'', status:'', prio:'', group:'', owner:'', email:'', seq:''};
let shown = PAGE;
function filtered(){
  const q = F.q.toLowerCase(), p = P();
  return Store.rows.filter((o) => (!F.status || o.status === F.status) && (!F.prio || o.priority === F.prio) && (!F.group || o[p.group] === F.group) && (!F.owner || o.owner === F.owner) &&
    (!F.email || (F.email === 'oui' ? !!o.email : !o.email)) &&
    (!F.seq || (F.seq === 'on' ? o.seq === 'Oui' && !o.optout : F.seq === 'off' ? o.seq !== 'Oui' && !o.optout : !!o.optout)) &&
    (!q || [o.company,o.enseigne,o.sector,o.need,o.address,o.commune,o.dept,o.contact,o.notes,o.owner,o.email].join(' ').toLowerCase().includes(q)))
    .sort((a,b) => (a.next || '9999').localeCompare(b.next || '9999') || a.priority.localeCompare(b.priority) || a.company.localeCompare(b.company));
}
const opts = (list, cur, empty) => (empty ? '<option value="">' + empty + '</option>' : '') + list.map((x) => '<option' + (x === cur ? ' selected' : '') + '>' + esc(x) + '</option>').join('');
const name = (o) => o.enseigne || o.company;
const gmail = (o) => pipeKey === 'tv'
  ? 'https://mail.google.com/mail/?view=cm&fs=1' + (o.email ? '&to=' + encodeURIComponent(o.email) : '') + '&su=' + encodeURIComponent(name(o) + ' et Tattevin') +
    '&body=' + encodeURIComponent('Bonjour' + (o.contact ? ' ' + o.contact : '') + ',\n\n')
  : 'https://mail.google.com/mail/?view=cm&fs=1' + (o.email ? '&to=' + encodeURIComponent(o.email) : '') +
    '&su=' + encodeURIComponent(o.company + ' × Q Factory : ' + (o.need || '').toLowerCase()) +
    '&body=' + encodeURIComponent('Bonjour,\n\nNous sommes Q Factory, une petite équipe basée près de chez vous qui crée des sites et des applications sur mesure pour les PME.\n\n' + (o.pitch || '') + '\n\nSeriez-vous disponible pour un échange de 20 minutes cette semaine ?\n\nBien à vous,\nL\'équipe Q Factory');
const searchUrl = (o) => 'https://www.google.com/search?q=' + encodeURIComponent(pipeKey === 'tv' ? name(o) + ' ' + (o.commune || '') + ' vin' : o.company + ' Bagnolet');

function shell(){
  const s = session(), p = P();
  app.innerHTML = '<header class="top"><div class="wrap"><span class="brand">Q Factory <small>/ admin</small></span>' +
    '<nav class="pipes" aria-label="Pipeline">' + Object.entries(PIPES).map(([k, x]) => '<button type="button" data-pipe="' + k + '" aria-pressed="' + (k === pipeKey) + '">' + esc(x.title) + ' <small>' + esc(x.sub) + '</small></button>').join('') + '</nav>' +
    (demo ? '<span class="demo">DÉMO · données fictives</span>' : '<span class="who">' + esc(s?.email || '') + '</span>') +
    (Store.url ? '<a class="btn sm" href="' + Store.url + '" target="_blank" rel="noopener">Google Sheet ↗</a><button class="btn sm" id="share" type="button">Partager</button>' : '') +
    '<a class="btn sm" href="../index.html">Site</a>' + (demo ? '<a class="btn sm" href="./">Connexion</a>' : '<button class="btn sm" id="out" type="button">Déconnexion</button>') + '</div></header>' +
    '<main class="wrap"><div class="kpis" id="kpis"></div>' +
    (p.seq ? '<div class="seqbar" id="seqbar"></div>' : '') +
    '<div class="tools"><input type="search" id="q" value="' + esc(F.q) + '" placeholder="' + (p.seq ? 'Rechercher un domaine, une commune, un dirigeant…' : 'Rechercher une entreprise, un secteur, une note…') + '" aria-label="Rechercher">' +
    '<select id="fPrio" aria-label="Priorité">' + opts(['A','B','C'], F.prio, 'Toutes priorités') + '</select>' +
    '<select id="fGroup" aria-label="' + (p.group === 'region' ? 'Région' : 'Secteur') + '"></select><select id="fOwner" aria-label="Suivi par"></select>' +
    (p.seq ? '<select id="fEmail" aria-label="Email connu">' + '<option value="">Email : tous</option><option value="oui"' + (F.email === 'oui' ? ' selected' : '') + '>Avec email</option><option value="non"' + (F.email === 'non' ? ' selected' : '') + '>Sans email</option></select>' +
      '<select id="fSeq" aria-label="Séquence">' + '<option value="">Séquence : tous</option><option value="on"' + (F.seq === 'on' ? ' selected' : '') + '>En séquence</option><option value="off"' + (F.seq === 'off' ? ' selected' : '') + '>Hors séquence</option><option value="out"' + (F.seq === 'out' ? ' selected' : '') + '>Désinscrits</option></select>' : '') +
    '<button class="btn main" id="add" type="button">+ Prospect</button><label class="btn" for="imp">Importer CSV / JSON</label><input type="file" id="imp" accept=".csv,.json" hidden></div>' +
    '<p class="count" id="count" aria-live="polite"></p><div id="list"></div><p class="err" id="msg" role="alert"></p></main>';
  const on = (id, ev, fn) => document.getElementById(id)?.addEventListener(ev, fn);
  document.querySelectorAll('[data-pipe]').forEach((b) => b.onclick = () => switchPipe(b.dataset.pipe));
  on('out','click', signOut);
  on('q','input', (e) => { F.q = e.target.value; shown = PAGE; render(); });
  on('fPrio','change', (e) => { F.prio = e.target.value; shown = PAGE; render(); });
  on('fGroup','change', (e) => { F.group = e.target.value; shown = PAGE; render(); });
  on('fOwner','change', (e) => { F.owner = e.target.value; shown = PAGE; render(); });
  on('fEmail','change', (e) => { F.email = e.target.value; shown = PAGE; render(); });
  on('fSeq','change', (e) => { F.seq = e.target.value; shown = PAGE; render(); });
  on('add','click', () => edit({id:'p' + Date.now().toString(36), company:'', priority:'B', status:'À contacter', added: today()}, true));
  on('imp','change', (e) => importFile(e.target.files[0]));
  on('share','click', async () => {
    const m = prompt("Adresse Google de la personne à qui ouvrir le Sheet (elle doit aussi être autorisée dans admin.js) :"); if (!m) return;
    try { await Store.share(m); alert('Accès donné à ' + m + '.'); } catch (e) { fail(e); }
  });
  render();
}
async function switchPipe(k){
  if (k === pipeKey) return;
  pipeKey = k; localStorage.setItem(PIPE_KEY, k);
  Object.assign(F, {q:'', status:'', prio:'', group:'', owner:'', email:'', seq:''}); shown = PAGE;
  app.innerHTML = '<p class="boot">Chargement de l\'onglet ' + esc(P().tab) + '…</p>';
  try { await Store.load(); shell(); } catch (e) { e.code === 'auth' ? loginView(e.message) : (shell(), fail(e)); }
}
function render(){
  const all = Store.rows, list = filtered(), p = P();
  const groups = [...new Set(all.map((o) => o[p.group]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
  document.getElementById('fGroup').innerHTML = opts(groups, F.group, p.groupLabel);
  document.getElementById('fOwner').innerHTML = opts(TEAM, F.owner, 'Toute l\'équipe');
  document.getElementById('kpis').innerHTML = ['', ...p.status].map((st) => '<button type="button" data-st="' + esc(st) + '" aria-pressed="' + (F.status === st) + '"><b>' + (st ? all.filter((o) => o.status === st).length : all.length).toLocaleString('fr-FR') + '</b><span>' + (st || 'Tous') + '</span></button>').join('');
  document.querySelectorAll('#kpis [data-st]').forEach((b) => b.onclick = () => { F.status = b.dataset.st; shown = PAGE; render(); });
  if (p.seq) seqBar(all, list);
  const n = list.length;
  document.getElementById('count').textContent = n.toLocaleString('fr-FR') + ' prospect' + (n > 1 ? 's' : '') + ' affiché' + (n > 1 ? 's' : '') + (n > shown ? ' · ' + shown + ' premiers à l\'écran' : '');
  const t = today(), page = list.slice(0, shown);
  const sub = (o) => p.seq ? [o.commune && o.commune + (o.dept ? ' (' + o.dept + ')' : ''), o.staff, o.contact].filter(Boolean).map(esc).join(' · ')
                           : esc(o.sector) + (o.staff ? ' · ' + esc(o.staff) + ' salariés' : '');
  const seqCell = (o) => o.optout ? '<span class="tag out" title="Désinscrit le ' + esc(o.optout) + '">désinscrit</span>' :
    o.seq === 'Oui' ? '<span class="tag on">en séquence · ' + esc(o.step || '0') + '/' + (MODELES.length - 1) + '</span>' + (o.lastSent ? '<span class="sub">dernier : ' + esc(o.lastSent.slice(0,10)) + '</span>' : '') :
    (o.email ? '<button class="btn sm" type="button" data-seq="' + esc(o.id) + '">Lancer</button>' : '<span class="sub">pas d\'email</span>');
  document.getElementById('list').innerHTML = !n ? '<p class="empty">Aucun prospect. Importez la liste ou ajoutez-en un.</p>' :
    '<table class="tbl"><thead><tr><th>Prio</th><th>' + (p.seq ? 'Domaine' : 'Entreprise') + '</th><th>' + (p.seq ? 'Contact' : 'Besoin') + '</th><th>Statut</th><th>Suivi par</th>' + (p.seq ? '<th>Séquence</th>' : '') + '<th>Prochaine action</th><th>Actions</th></tr></thead><tbody>' +
    page.map((o) => '<tr><td><span class="pr ' + esc(o.priority) + '" title="Priorité ' + esc(o.priority) + '">' + esc(o.priority) + '</span></td>' +
      '<td class="co"><button type="button" data-open="' + esc(o.id) + '">' + esc(name(o)) + '</button><span class="sub">' + sub(o) + '</span></td>' +
      '<td>' + (p.seq ? (o.email ? '<a href="mailto:' + esc(o.email) + '">' + esc(o.email) + '</a>' : '<span class="sub">email à trouver</span>') + (o.phone ? '<span class="sub">' + esc(o.phone) + '</span>' : '') : esc(o.need)) + '</td>' +
      '<td><select class="st" data-st-id="' + esc(o.id) + '" aria-label="Statut de ' + esc(name(o)) + '">' + opts(p.status, o.status) + '</select></td>' +
      '<td><select class="st" data-ow-id="' + esc(o.id) + '" aria-label="Suivi de ' + esc(name(o)) + '">' + opts(TEAM, o.owner, '—') + '</select></td>' +
      (p.seq ? '<td>' + seqCell(o) + '</td>' : '') +
      '<td' + (o.next && o.next < t && !CLOSED.includes(o.status) ? ' class="late"' : '') + '>' + esc(o.next || '—') + '</td>' +
      '<td><div class="acts"><a class="btn sm" href="' + gmail(o) + '" target="_blank" rel="noopener" title="Écrire avec Gmail">Gmail</a>' +
      '<a class="btn sm" href="' + searchUrl(o) + '" target="_blank" rel="noopener" title="Chercher le site et le contact">Chercher</a>' +
      (o.source ? '<a class="btn sm" href="' + (o.source.startsWith('http') ? '' : 'https://') + esc(o.source) + '" target="_blank" rel="noopener" title="Fiche officielle">Fiche</a>' : '') + '</div></td></tr>').join('') + '</tbody></table>' +
    (n > shown ? '<p class="more"><button class="btn" id="more" type="button">Afficher ' + Math.min(PAGE, n - shown) + ' de plus</button></p>' : '');
  document.getElementById('more')?.addEventListener('click', () => { shown += PAGE; render(); });
  const find = (id) => Store.rows.find((o) => o.id === id);
  document.querySelectorAll('[data-open]').forEach((b) => b.onclick = () => edit(find(b.dataset.open)));
  document.querySelectorAll('[data-st-id]').forEach((s) => s.onchange = () => patch(find(s.dataset.stId), {status: s.value}));
  document.querySelectorAll('[data-ow-id]').forEach((s) => s.onchange = () => patch(find(s.dataset.owId), {owner: s.value}));
  document.querySelectorAll('[data-seq]').forEach((b) => b.onclick = () => startSeq([find(b.dataset.seq)]));
}
/* Bandeau de la séquence d'emails automatiques (Tattevin). */
function seqBar(all, list){
  const inSeq = all.filter((o) => o.seq === 'Oui' && !o.optout).length;
  const ready = list.filter((o) => o.email && o.seq !== 'Oui' && !o.optout && ['À contacter','Contacté'].includes(o.status));
  const withMail = all.filter((o) => o.email).length, out = all.filter((o) => o.optout).length;
  document.getElementById('seqbar').innerHTML = '<div><b>Séquence d\'emails</b> · ' + (MODELES.length - 1) + ' messages (J0, J+4, J+14), envoyés par le script du Sheet depuis l\'adresse des Réglages. Elle s\'arrête seule si le vigneron répond ou se désinscrit.' +
    '<span class="sub">' + withMail + ' avec email · ' + inSeq + ' en séquence · ' + out + ' désinscrit' + (out > 1 ? 's' : '') + '</span></div>' +
    '<div class="acts">' + (Store.url ? '<a class="btn sm" href="' + Store.url + '" target="_blank" rel="noopener">Modèles et réglages ↗</a>' : '') +
    '<button class="btn sm main" type="button" id="seqAll"' + (ready.length ? '' : ' disabled') + '>Lancer pour les ' + ready.length + ' filtrés avec email</button>' +
    (inSeq ? '<button class="btn sm" type="button" id="seqStop">Tout arrêter</button>' : '') + '</div>';
  document.getElementById('seqAll').onclick = () => startSeq(ready);
  const stop = document.getElementById('seqStop');
  if (stop) stop.onclick = async () => {
    if (!confirm('Retirer les ' + inSeq + ' prospects de la séquence ? Aucun nouvel email ne partira.')) return;
    try { await Store.patch(all.filter((o) => o.seq === 'Oui').map((o) => ({o, change:{seq:''}}))); render(); } catch (e) { fail(e); }
  };
}
async function startSeq(list){
  list = list.filter((o) => o && o.email && !o.optout);
  if (!list.length) return;
  if (list.length > 1 && !confirm('Mettre ' + list.length + ' prospects dans la séquence ? Les emails partiront au rythme réglé dans le Sheet (onglet Réglages, « actif » doit valoir Oui).')) return;
  try { await Store.patch(list.map((o) => ({o, change:{seq:'Oui', step: o.step || '0'}}))); render(); } catch (e) { fail(e); }
}
async function patch(o, change){
  try { await Store.patch([{o, change}]); render(); } catch (e) { fail(e); }
}
function fail(e){ if (e.code === 'auth') return loginView(e.message); const m = document.getElementById('msg'); if (m) m.textContent = e.message; }

/* ---------------- fiche prospect ---------------- */
function edit(o, isNew){
  const p = P();
  const dlg = document.getElementById('dlg'), f = document.getElementById('dlgForm');
  const field = (k, type, full) => '<label' + (full ? ' class="full"' : '') + '>' + LABEL[k] +
    (k === 'status' ? '<select name="status">' + opts(p.status, o.status) + '</select>' :
     k === 'owner' ? '<select name="owner">' + opts(TEAM, o.owner, '—') + '</select>' :
     k === 'priority' ? '<select name="priority">' + opts(['A','B','C'], o.priority) + '</select>' :
     k === 'seq' ? '<select name="seq">' + opts(['Oui'], o.seq, 'Non') + '</select>' :
     type === 'area' ? '<textarea name="' + k + '">' + esc(o[k]) + '</textarea>' :
     type === 'ro' ? '<input value="' + esc(o[k] || '—') + '" readonly>' :
     '<input name="' + k + '" type="' + (type || 'text') + '" value="' + esc(o[k]) + '"' + (k === 'company' ? ' required' : '') + '>') + '</label>';
  const body = p.seq
    ? field('company','text',true) + field('enseigne') + field('contact') + field('status') + field('priority') + field('owner') + field('next','date') +
      field('email','email') + field('phone','tel') + field('website','url') + field('seq') + field('step','ro') + field('lastSent','ro') +
      field('notes','area',true) + field('address','text',true) + field('staff','ro') + field('naf','ro')
    : field('company','text',true) + field('status') + field('priority') + field('owner') + field('next','date') +
      field('website','url') + field('phone','tel') + field('email','email') + field('sector') + field('need','text',true) + field('pitch','area',true) + field('notes','area',true) +
      field('address','text',true);
  f.innerHTML = '<p class="prompt">' + (isNew ? 'nouveau prospect' : 'fiche prospect') + '</p><h2>' + esc(name(o) || 'Nouveau prospect') + '</h2>' +
    (o.pitch ? '<div class="pitch"><b>Idée :</b> ' + esc(o.pitch) + '</div>' : '') +
    (o.optout ? '<div class="pitch">Désinscrit le ' + esc(o.optout) + ' : plus aucun email automatique.</div>' : '') +
    '<div class="grid">' + body + '</div>' +
    '<div class="foot">' + (o.source ? '<a class="btn" href="' + (o.source.startsWith('http') ? '' : 'https://') + esc(o.source) + '" target="_blank" rel="noopener">Fiche officielle ↗</a>' : '') +
    (o.company ? '<a class="btn" href="' + searchUrl(o) + '" target="_blank" rel="noopener">Chercher ↗</a><a class="btn" href="' + gmail(o) + '" target="_blank" rel="noopener">Écrire avec Gmail ↗</a>' : '') +
    '<button class="btn" value="cancel" type="submit" formnovalidate>Annuler</button><button class="btn main" value="ok" type="submit">Enregistrer</button></div>';
  dlg.showModal();
  dlg.onclose = async () => {
    if (dlg.returnValue !== 'ok') return;
    const data = Object.fromEntries(new FormData(f));
    if (data.seq === 'Oui' && !data.email) data.seq = '';
    try {
      if (isNew) await Store.addMany([{...o, ...data}]);
      else {
        const change = Object.fromEntries(Object.entries(data).filter(([k, v]) => String(o[k] ?? '') !== v));
        if (Object.keys(change).length) await Store.patch([{o, change}]);
      }
      render();
    } catch (e) { fail(e); }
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
  const msg = document.getElementById('msg');
  try {
    const text = await file.text();
    const list = (file.name.endsWith('.json') ? JSON.parse(text) : parseCSV(text)).map((o) => ({...o, id: o.id || o.siren || 'p' + Math.random().toString(36).slice(2,8), status: o.status || 'À contacter', priority: o.priority || 'B', added: o.added || today()}));
    const have = new Set(Store.rows.map((o) => o.id));
    const fresh = list.filter((o) => o.company && !have.has(o.id));
    await Store.addMany(fresh, (a, b) => { msg.textContent = 'Import dans l\'onglet ' + P().tab + ' : ' + a + ' / ' + b + '…'; });
    render();
    msg.textContent = fresh.length + ' prospect(s) ajouté(s) dans l\'onglet ' + P().tab + ', ' + (list.length - fresh.length) + ' déjà présent(s) ou incomplet(s).';
  } catch (e) { fail(e); }
}

/* ---------------- démo ---------------- */
const DEMO = {
  qf(){
    const d = [
      ['Boulangerie du Plateau','Boulangerie / alimentaire','10 à 19','Site + précommande','A','RDV','Quentin'],
      ['Bâtiments Est Rénovation','BTP / artisans','20 à 49','App interne chantiers','A','Contacté','Benoit'],
      ['Net & Clean Services','Nettoyage / sécurité','50 à 99','App interne planning agents','A','À contacter',''],
      ['Cabinet Conseil Gallieni','Juridique / comptabilité','10 à 19','Espace client + IA documents','A','Devis envoyé','Quentin'],
      ['Garage des Coutures','Garage / auto-moto','6 à 9','Prise de RDV + devis','C','À contacter',''],
      ['Compagnie de danse Exemple','Culture / sport / association','6 à 9','Site + adhésions en ligne','B','Gagné','Love']
    ];
    return d.map(([company,sector,staff,need,priority,status,owner], i) => ({id:'demo' + i, _row: i + 2, company, sector, staff, need, priority, status, owner, next: i < 3 ? today() : '', pitch:'Exemple fictif : ' + need.toLowerCase() + ' adapté à cette entreprise.', address:'Bagnolet (exemple)', source:'', added: today()}));
  },
  tv(){
    const d = [
      ['SCEA du Clos Exemple','Clos Exemple','Saint-Émilion','33','Nouvelle-Aquitaine','A','Répondu','Benoit','contact@clos-exemple.test','Oui','1'],
      ['EARL Vignoble Fictif','Domaine Fictif','Beaune','21','Bourgogne-Franche-Comté','A','Contacté','','bonjour@domaine-fictif.test','Oui','2'],
      ['GAEC des Coteaux Imaginaires','','Gaillac','81','Occitanie','B','À contacter','','','',''],
      ['SAS Maison Démo','Maison Démo','Épernay','51','Grand Est','B','Démo','Quentin','cave@maison-demo.test','',''],
      ['EARL Les Terrasses Test','Les Terrasses','Banyuls-sur-Mer','66','Occitanie','C','À contacter','','vins@terrasses.test','','']
    ];
    return d.map(([company,enseigne,commune,dept,region,priority,status,owner,email,seq,step], i) => ({id:'demo' + i, _row: i + 2, company, enseigne, commune, dept, region, priority, status, owner, email, seq, step, lastSent: seq ? today() : '', contact: 'Exemple ' + (i + 1), staff:'6 à 9 salariés', naf:'Culture de la vigne', address: commune + ' (exemple)', source:'', added: today()}));
  }
};

/* ---------------- démarrage ---------------- */
async function start(){
  if (!demo && !session()) return loginView();
  app.innerHTML = '<p class="boot">Ouverture du Google Sheet…</p>';
  try { await Store.init(); shell(); } catch (e) { loginView(e.message); }
}
start();
})();
