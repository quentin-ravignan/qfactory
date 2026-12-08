/* Tattevin · envoi automatique de la séquence d'emails
   ---------------------------------------------------------------------------
   À coller dans le Google Sheet « Q Factory — Prospection » :
   Extensions → Apps Script → remplacer le contenu de Code.gs par ce fichier.

   Installation (une fois) :
   1. Déployer → Nouveau déploiement → type « Application Web »,
      Exécuter en tant que : Moi, Accès : Tout le monde → Déployer.
      (C'est la page de désinscription : elle ne montre aucune donnée.)
   2. Lancer la fonction setup() une fois (bouton Exécuter) et accepter les autorisations.
      Elle enregistre le lien de désinscription et programme l'envoi toutes les heures.
   3. Dans Gmail : Paramètres → Comptes → « Envoyer des e-mails en tant que » → ajouter
      l'adresse de l'onglet Réglages (ex. contact@tattevin.app).
   4. Onglet Réglages : « actif » = Oui.

   Règles :
   - jours ouvrés, 9 h – 18 h (heure de Paris), au plus « max_par_jour » emails par jour ;
   - un prospect reçoit l'étape suivante quand le délai de l'onglet Modèles est passé ;
   - la séquence s'arrête s'il répond, s'il se désinscrit, ou si son statut n'est plus
     « À contacter » / « Contacté » ;
   - chaque email contient un lien de désinscription. */

const TAB = 'Tattevin', TPL = 'Modèles', CFG = 'Réglages', LOG = 'Journal';

function setup() {
  const url = ScriptApp.getService().getUrl();
  if (!url) throw new Error("Déployez d'abord le script en Application Web (Déployer → Nouveau déploiement), puis relancez setup().");
  setCfg_('lien_desinscription', url);
  if (!PropertiesService.getScriptProperties().getProperty('secret')) {
    PropertiesService.getScriptProperties().setProperty('secret', Utilities.getUuid());
  }
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('run').timeBased().everyHours(1).create();
  Logger.log('Prêt. Lien de désinscription : ' + url);
}

/* Tâche horaire : repère les réponses, puis envoie les emails dus. */
function run() {
  const cfg = cfg_();
  if (String(cfg.actif).toLowerCase() !== 'oui') return;
  const now = new Date();
  const hour = Number(Utilities.formatDate(now, 'Europe/Paris', 'H'));
  const day = Number(Utilities.formatDate(now, 'Europe/Paris', 'u')); // 1 = lundi … 7 = dimanche
  if (day > 5 || hour < 9 || hour >= 18) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(TAB);
    const data = sh.getDataRange().getValues();
    const head = data[0].map(String), col = (k) => head.indexOf(k);
    const C = {email: col('email'), seq: col('seq'), step: col('step'), last: col('lastSent'), out: col('optout'), status: col('status'),
               company: col('company'), ens: col('enseigne'), contact: col('contact'), commune: col('commune'), id: col('id'), notes: col('notes')};
    const tpl = templates_();
    markReplies_(sh, data, C);

    const sentToday = sentToday_();
    let budget = Math.max(0, Math.min(Number(cfg.max_par_jour) || 50, MailApp.getRemainingDailyQuota()) - sentToday);
    for (let r = 1; r < data.length && budget > 0; r++) {
      const row = data[r];
      const email = String(row[C.email] || '').trim();
      if (row[C.seq] !== 'Oui' || !email || row[C.out]) continue;
      if (['À contacter', 'Contacté'].indexOf(String(row[C.status])) < 0) continue;
      const step = Number(row[C.step] || 0), next = tpl[step];
      if (!next) { sh.getRange(r + 1, C.seq + 1).setValue('Terminée'); continue; }
      const last = row[C.last] ? new Date(row[C.last]) : null;
      if (last && now - last < next.delay * 864e5) continue;

      const vars = {
        domaine: row[C.ens] || row[C.company], entreprise: row[C.company], commune: row[C.commune],
        ' contact': row[C.contact] ? ' ' + row[C.contact] : '',
        lien_demo: cfg.lien_demo, expediteur: cfg.expediteur,
        desinscription: cfg.lien_desinscription + '?u=' + encodeURIComponent(row[C.id]) + '&k=' + sign_(row[C.id])
      };
      const subject = fill_(next.subject, vars), body = fill_(next.body, vars);
      try {
        GmailApp.sendEmail(email, subject, body, {from: cfg.expediteur, name: cfg.nom_expediteur, replyTo: cfg.expediteur});
      } catch (e) {
        log_(row[C.id], email, step + 1, 'Erreur : ' + e.message);
        if (/from|alias|Invalid argument/i.test(e.message)) throw new Error("L'adresse " + cfg.expediteur + " n'est pas encore un alias « Envoyer en tant que » de ce Gmail.");
        continue;
      }
      const stamp = Utilities.formatDate(now, 'Europe/Paris', "yyyy-MM-dd'T'HH:mm");
      sh.getRange(r + 1, C.step + 1).setValue(String(step + 1));
      sh.getRange(r + 1, C.last + 1).setValue(stamp);
      if (row[C.status] === 'À contacter') sh.getRange(r + 1, C.status + 1).setValue('Contacté');
      log_(row[C.id], email, step + 1, 'Envoyé : ' + subject);
      budget--;
    }
  } finally {
    lock.releaseLock();
  }
}

/* Un vigneron qui répond sort de la séquence et passe en « Répondu ». */
function markReplies_(sh, data, C) {
  const threads = GmailApp.search('in:inbox newer_than:3d -from:me', 0, 100);
  const senders = {};
  threads.forEach((t) => t.getMessages().forEach((m) => {
    const f = (m.getFrom().match(/<([^>]+)>/) || [null, m.getFrom()])[1].trim().toLowerCase();
    senders[f] = true;
  }));
  for (let r = 1; r < data.length; r++) {
    const email = String(data[r][C.email] || '').trim().toLowerCase();
    if (!email || !senders[email] || data[r][C.seq] !== 'Oui') continue;
    sh.getRange(r + 1, C.seq + 1).setValue('Répondu');
    sh.getRange(r + 1, C.status + 1).setValue('Répondu');
    data[r][C.seq] = 'Répondu';
    log_(data[r][C.id], email, '', 'Réponse reçue : séquence arrêtée');
  }
}

/* Page de désinscription (Application Web). */
function doGet(e) {
  const id = e && e.parameter && e.parameter.u, k = e && e.parameter && e.parameter.k;
  let ok = false;
  if (id && k && k === sign_(id)) {
    const sh = SpreadsheetApp.getActive().getSheetByName(TAB);
    const data = sh.getDataRange().getValues(), head = data[0].map(String);
    const ci = head.indexOf('id'), co = head.indexOf('optout'), cs = head.indexOf('seq');
    for (let r = 1; r < data.length; r++) if (String(data[r][ci]) === String(id)) {
      sh.getRange(r + 1, co + 1).setValue(Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd'));
      sh.getRange(r + 1, cs + 1).setValue('');
      log_(id, '', '', 'Désinscription');
      ok = true; break;
    }
  }
  const msg = ok ? 'C\'est noté : vous ne recevrez plus aucun email de Tattevin.' : 'Ce lien de désinscription n\'est pas valide. Répondez simplement « stop » à notre email et nous vous retirerons de la liste.';
  return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width,initial-scale=1"><div style="font:16px/1.5 system-ui,sans-serif;max-width:520px;margin:15vh auto;padding:20px;color:#3a0d17"><h1 style="font-size:22px;color:#7a1f35">Tattevin</h1><p>' + msg + '</p></div>').setTitle('Tattevin · désinscription');
}

/* ---------- outils ---------- */
function cfg_() {
  const v = SpreadsheetApp.getActive().getSheetByName(CFG).getDataRange().getValues();
  const o = {}; v.slice(1).forEach((r) => { if (r[0]) o[String(r[0]).trim()] = String(r[1]).trim(); });
  return o;
}
function setCfg_(key, val) {
  const sh = SpreadsheetApp.getActive().getSheetByName(CFG), v = sh.getDataRange().getValues();
  for (let r = 1; r < v.length; r++) if (v[r][0] === key) return sh.getRange(r + 1, 2).setValue(val);
  sh.appendRow([key, val, '']);
}
function templates_() {
  const v = SpreadsheetApp.getActive().getSheetByName(TPL).getDataRange().getValues();
  return v.slice(1).filter((r) => r[2] && r[3]).sort((a, b) => Number(a[0]) - Number(b[0]))
    .map((r) => ({delay: Number(r[1]) || 0, subject: String(r[2]), body: String(r[3])}));
}
function fill_(s, vars) { return s.replace(/\{\{( ?[\w]+)\}\}/g, (m, k) => (k in vars ? String(vars[k] || '') : m)); }
function sign_(id) {
  const secret = PropertiesService.getScriptProperties().getProperty('secret') || '';
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(String(id), secret)).slice(0, 16);
}
function log_(id, email, step, what) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(LOG);
  if (!sh) { sh = ss.insertSheet(LOG); sh.appendRow(['date', 'id', 'email', 'étape', 'résultat']); sh.setFrozenRows(1); }
  sh.appendRow([Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd HH:mm'), id, email, step, what]);
}
function sentToday_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(LOG); if (!sh) return 0;
  const d = Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd');
  return sh.getDataRange().getValues().filter((r) => String(r[0]).indexOf(d) === 0 && String(r[4]).indexOf('Envoyé') === 0).length;
}
