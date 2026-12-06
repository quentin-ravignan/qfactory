{
/* ---------- Réglages ---------- */
const NAMES = ['Q Factory', 'Garage', 'Swell', 'Vibe'];
/* Domaine email de chaque nom : contact@<domaine>. À changer quand le domaine est acheté. */
const DOMAINS = {'Q Factory':'qfactory.com', 'Garage':'garage.com', 'Swell':'swell.com', 'Vibe':'vibe.com'};
const CONTACT = {
  linkedin: 'https://www.linkedin.com/in/quentin-de-ravignan/',
  whatsapp: '33768774819'   // format international sans + ni espaces
};
const email = () => 'contact@' + (DOMAINS[brand] || 'qfactory.com');
/* Grille de prix (€ HT par mois) : base = forfait, perUser = par personne. À ajuster. */
const NEEDS = [
  {id:'mail',  base:0,  perUser:6, fr:['Emails pro et agenda','Adresses à votre nom de domaine, agendas partagés'], en:['Business email and calendar','Addresses on your own domain, shared calendars']},
  {id:'site',  base:59, perUser:0, fr:['Site web','Vitrine ou boutique, hébergé et mis à jour'], en:['Website','Showcase or shop, hosted and kept up to date']},
  {id:'rh',    base:79, perUser:3, fr:['App RH','Congés, notes de frais, arrivées et départs'], en:['HR app','Leave, expenses, onboarding and offboarding']},
  {id:'fin',   base:99, perUser:2, fr:['App Finance','Factures, dépenses, tableaux de bord'], en:['Finance app','Invoices, spending, dashboards']},
  {id:'crm',   base:69, perUser:4, fr:['CRM et ventes','Clients, devis, relances, caisse'], en:['CRM and sales','Customers, quotes, follow-ups, point of sale']},
  {id:'cloud', base:0,  perUser:4, fr:['Cloud et sauvegardes','Fichiers partagés, sauvegardes chaque nuit'], en:['Cloud and backups','Shared files, nightly backups']},
  {id:'ia',    base:49, perUser:5, fr:['Assistant IA','Un assistant qui connaît vos documents et vos outils'], en:['AI assistant','An assistant that knows your documents and tools']},
  {id:'help',  base:0,  perUser:8, fr:['Support et sécurité','Comptes, accès, double authentification, assistance'], en:['Support and security','Accounts, access, two-factor sign-in, help desk']}
];
const DISCOUNT = (n) => n >= 50 ? .15 : n >= 20 ? .10 : 0;

/* ---------- Textes FR / EN ({b} = nom de l'entreprise) ---------- */
const T = {
fr:{navHome:'Accueil',navProj:'Projets',navContact:'Contactez-nous',intro:['Système en ligne.','Votre informatique pourrait être plus simple.','Un autre choix existe.','Entrez.'],skip:'Passer',nameLabel:"nom de l'entreprise",ctaPill:'Choisir votre pilule',ctaProj:'Voir les projets',
 st1:'projets en production',st2:'langues livrées',st3:'pays',st3v:'France · Sénégal · Philippines',st4:'premier écran',st4v:'en quelques jours',
 type:'{b} conçoit, code et fait tourner vos sites, apps, IA, cloud et emails. Un abonnement mensuel, un seul interlocuteur.',
 choicePrompt:"un choix s'impose",choiceTitle:'Vous restez chez votre fournisseur actuel, ou vous passez chez {B}&nbsp;?',
 blueT:'Pilule bleue',blueD:'Je passe chez {B}. Montrez-moi ce que cela coûterait.',redT:'Pilule rouge',redD:'Je reste avec mon fournisseur actuel.',
 quizPrompt:'devis express, en 30 secondes',qEmp:'Combien de personnes dans votre équipe&nbsp;?',qEmpAria:'Nombre de personnes',qNeeds:'De quoi avez-vous besoin&nbsp;?',qWhen:'Pour quand&nbsp;?',
 when:['Dès que possible','Dans 1 à 3 mois','Je me renseigne'],
 redPrompt:'choix enregistré',redTitle:'Dommage. Vous auriez pu économiser.',redText:"Si vous changez d'avis, laissez votre email : nous reprendrons contact quand vous voudrez, sans engagement.",redLabel:'Votre email',redPh:'vous@entreprise.com',redBtn:'Être recontacté',
 auBadge:'Offert',auTitle:'Audit de cybersécurité gratuit pour votre entreprise',auText:'En une heure, nous passons en revue les points qui exposent le plus les petites structures, et vous recevez une synthèse claire avec les actions prioritaires. Sans engagement.',auBtn:'Demander mon audit gratuit',contactUs:'Contactez-nous',
 auItems:[['Emails','Usurpation, réglages SPF, DKIM et DMARC, hameçonnage'],['Comptes et mots de passe','Double authentification, comptes partagés, anciens accès'],['Sauvegardes','Ce qui est sauvegardé, où, et si la restauration fonctionne'],['Site web et nom de domaine','Certificat, mises à jour, renouvellement du domaine'],['Postes et téléphones','Mises à jour, chiffrement, appareils perdus']],
 auMsg:(b) => 'Bonjour,\nJe souhaite un audit de cybersécurité gratuit de mon entreprise avec ' + b + '.\nEntreprise :\nNombre de personnes :\n\nMerci !',
 svcTitle:'Ce que nous fabriquons',svcLede:"Un seul interlocuteur pour l'idée, le design, le code et l'hébergement.",lastTitle:'Derniers projets',allProj:'Tous les projets',
 projPrompt:'ls ./projets',projTitle:'Projets',projLede:'Associations, entreprises familiales, cabinets, clubs, apps personnelles et jeux. Tous sont en production et utilisés.',
 whoTitle:'Qui est derrière {B}',
 bio1:"{B}, c'est une petite équipe d'experts du numérique et de développeurs. Nous concevons, codons et faisons tourner des outils utilisés chaque jour, des grandes organisations internationales aux petites structures.",
 bio2:"Notre expérience couvre la transformation numérique, les applications métier et l'IA, le paiement mobile et la fintech, sur plusieurs continents. Nous savons livrer des outils qui fonctionnent sur le terrain, pas seulement en démonstration.",
 bio3:"Associations, entreprises familiales, cabinets, clubs ou PME : nous travaillons en petit comité, avec un interlocuteur unique, des cycles courts et des outils qui restent à votre nom.",
 track:[['Apps, automatisations et agents IA','Low-code, données, IA générative, en production sur le terrain'],['Paiement mobile et fintech','Déploiements dans plusieurs pays et sur plusieurs continents'],['Produit et développement','Product Owners et développeurs, de la feuille de route à la mise en ligne'],['Cloud, sécurité et support','Comptes, accès, sauvegardes et assistance au quotidien']],
 tiles:['Notre réseau et nos recommandations','Le plus rapide pour un premier échange','Pour un cahier des charges ou un devis'],
 briefT:'Préparer votre message',briefD:'Cochez ce qui vous intéresse, décrivez votre projet en deux lignes : le message est prêt pour WhatsApp ou à copier dans un email.',
 msgLabel:'Votre projet en quelques mots',msgPh:'Ex. : un site pour notre association avec une boutique et un espace membres.',sendWa:'Ouvrir dans WhatsApp',copyMsg:'Copier le message',
 foot1:'{b} · sites, apps, IA, cloud · Paris',foot2:'Tarifs indicatifs, hors taxes.',
 cats:['Tous','Sites','Applications','Jeux'],catsAria:'Filtrer les projets',forWho:'Pour qui :',online:'Voir en ligne ↗',
 qFor:(n) => 'devis pour ' + n + ' personne' + (n>1?'s':''),qSvc:'Service',qMonth:'Par mois',qFlat:'forfait',qPers:'pers.',
 qDisc:(k) => 'Remise équipe de ' + k + ' personnes et plus',qNote:(w) => 'Tarifs indicatifs hors taxes, à confirmer après un premier échange. Démarrage : ' + w.toLowerCase() + '.',
 qSub:'Votre abonnement {b}',qPer:(p) => 'par mois, hors taxes · soit ' + p + ' par personne',
 qIncl:['Mise en place incluse, sans frais de départ','Migration depuis votre fournisseur actuel','Engagement 12 mois, puis sans engagement','Un interlocuteur unique'],
 qOk:'Valider ce devis',qCopy:'Copier',qEmpty:'Cochez au moins un besoin pour voir votre devis.',
 qMsg:(b,n,L,w,t) => 'Bonjour,\nJe souhaite passer chez ' + b + '.\nÉquipe : ' + n + ' personne' + (n>1?'s':'') + '\nBesoins : ' + L + '\nDémarrage : ' + w + '\nDevis indicatif : ' + t + ' HT / mois.\n\nPouvez-vous me recontacter ?',
 redMsg:(m) => "Bonjour,\nJ'ai pris la pilule rouge, mais je veux bien être recontacté plus tard.\nMon email : " + m,
 hello:'Bonjour,',interest:'Je suis intéressé·e par : ',bye:'À bientôt !',
 waOpen:"WhatsApp s'ouvre avec votre message. Sinon, copiez-le :",copied:'Copié.',selectCopy:'Sélectionnez le texte pour le copier.',mockAria:"Aperçu redessiné de l'application Foxerie",shotAlt:"Capture d'écran de "},
en:{navHome:'Home',navProj:'Projects',navContact:'Contact us',intro:['System online.','Your IT could be simpler.','Another choice exists.','Come in.'],skip:'Skip',nameLabel:'company name',ctaPill:'Choose your pill',ctaProj:'See the projects',
 st1:'projects in production',st2:'languages shipped',st3:'countries',st3v:'France · Senegal · Philippines',st4:'first screen',st4v:'within days',
 type:'{b} designs, builds and runs your websites, apps, AI, cloud and email. One monthly subscription, one point of contact.',
 choicePrompt:'time to choose',choiceTitle:'Do you stay with your current provider, or switch to {B}?',
 blueT:'Blue pill',blueD:'I switch to {B}. Show me what it would cost.',redT:'Red pill',redD:'I stay with my current provider.',
 quizPrompt:'express quote, in 30 seconds',qEmp:'How many people are on your team?',qEmpAria:'Number of people',qNeeds:'What do you need?',qWhen:'When?',
 when:['As soon as possible','In 1 to 3 months','Just looking'],
 redPrompt:'choice saved',redTitle:'Too bad. You could have saved money.',redText:'If you change your mind, leave your email: we will get back in touch whenever you like, no strings attached.',redLabel:'Your email',redPh:'you@company.com',redBtn:'Get in touch later',
 auBadge:'Free',auTitle:'Get a free cyber security audit of your company',auText:'In one hour, we review the points that expose small organisations the most, and you get a clear summary with the priority actions. No strings attached.',auBtn:'Get my free audit',contactUs:'Contact us',
 auItems:[['Email','Spoofing, SPF, DKIM and DMARC settings, phishing'],['Accounts and passwords','Two-factor sign-in, shared accounts, old access'],['Backups','What is backed up, where, and whether restore works'],['Website and domain','Certificate, updates, domain renewal'],['Computers and phones','Updates, encryption, lost devices']],
 auMsg:(b) => 'Hello,\nI would like a free cyber security audit of my company with ' + b + '.\nCompany:\nNumber of people:\n\nThank you!',
 svcTitle:'What we build',svcLede:'One point of contact for the idea, the design, the code and the hosting.',lastTitle:'Latest projects',allProj:'All projects',
 projPrompt:'ls ./projects',projTitle:'Projects',projLede:'Non-profits, family businesses, consultancies, clubs, personal apps and games. All of them are live and in daily use.',
 whoTitle:'Who is behind {B}',
 bio1:'{B} is a small team of digital experts and developers. We design, build and run tools used every day, from large international organisations to small teams.',
 bio2:'Our experience spans digital transformation, business apps and AI, mobile money and fintech, across several continents. We know how to ship tools that work in the field, not just in a demo.',
 bio3:'Non-profits, family businesses, consultancies, clubs or SMEs: we work as a small team, with a single point of contact, short cycles and tools that stay in your name.',
 track:[['Apps, automation and AI agents','Low-code, data, generative AI, in production in the field'],['Mobile money and fintech','Rollouts in several countries and on several continents'],['Product and development','Product Owners and developers, from roadmap to launch'],['Cloud, security and support','Accounts, access, backups and day-to-day help']],
 tiles:['Our network and recommendations','The fastest way to a first chat','For a brief or a quote'],
 briefT:'Prepare your message',briefD:'Tick what interests you and describe your project in two lines: the message is ready for WhatsApp or to paste into an email.',
 msgLabel:'Your project in a few words',msgPh:'E.g. a website for our non-profit with a shop and a members area.',sendWa:'Open in WhatsApp',copyMsg:'Copy the message',
 foot1:'{b} · websites, apps, AI, cloud · Paris',foot2:'Indicative prices, excluding VAT.',
 cats:['All','Websites','Apps','Games'],catsAria:'Filter projects',forWho:'Who it is for:',online:'See it live ↗',
 qFor:(n) => 'quote for ' + n + ' ' + (n>1?'people':'person'),qSvc:'Service',qMonth:'Per month',qFlat:'flat fee',qPers:'people',
 qDisc:(k) => 'Team discount, ' + k + ' people or more',qNote:(w) => 'Indicative prices excluding VAT, to be confirmed after a first call. Start: ' + w.toLowerCase() + '.',
 qSub:'Your {b} subscription',qPer:(p) => 'per month, excl. VAT · ' + p + ' per person',
 qIncl:['Setup included, no upfront fee','Migration from your current provider','12-month commitment, then cancel anytime','A single point of contact'],
 qOk:'Accept this quote',qCopy:'Copy',qEmpty:'Tick at least one need to see your quote.',
 qMsg:(b,n,L,w,t) => 'Hello,\nI would like to switch to ' + b + '.\nTeam: ' + n + ' ' + (n>1?'people':'person') + '\nNeeds: ' + L + '\nStart: ' + w + '\nIndicative quote: ' + t + ' excl. VAT / month.\n\nCould you get back to me?',
 redMsg:(m) => 'Hello,\nI took the red pill, but I am happy to be contacted later.\nMy email: ' + m,
 hello:'Hello,',interest:'I am interested in: ',bye:'Talk soon!',
 waOpen:'WhatsApp opens with your message. Otherwise, copy it:',copied:'Copied.',selectCopy:'Select the text to copy it.',mockAria:'Redrawn preview of the Foxerie app',shotAlt:'Screenshot of '}
};

const ICON = {
  web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 8.5h19M6 6.3h.01M8.5 6.3h.01"/></svg>',
  app:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>',
  ia:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
  cloud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 18.5h10a4 4 0 0 0 .6-8 5.5 5.5 0 0 0-10.6-1.3A4.7 4.7 0 0 0 7 18.5z"/></svg>',
  tool:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 6h10M4 12h16M4 18h7"/><circle cx="17" cy="6" r="2.2"/><circle cx="14" cy="18" r="2.2"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 6.5l9 6.5 9-6.5"/></svg>',
  in:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="2.5" width="19" height="19" rx="3"/><path d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.6v3.5"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.4 19z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1-.4-2.4-1.8-2.8-2.8l.9-1-1-2z"/></svg>'
};
const SERVICES = [
  ['web',{fr:['Sites web','Vitrines, sites associatifs, boutiques, multilingues. Rapides, accessibles, faciles à mettre à jour.'],en:['Websites','Showcase sites, non-profit sites, shops, multilingual. Fast, accessible, easy to update.']}],
  ['app',{fr:['Applications','Caisse, réservations, espaces membres, RH, finance : des apps web qui marchent sur téléphone.'],en:['Apps','Point of sale, bookings, members areas, HR, finance: web apps that work on a phone.']}],
  ['ia',{fr:['IA',"Assistants, reconnaissance d'images, tri et résumé de documents, veille automatique branchée sur vos outils."],en:['AI','Assistants, image recognition, document sorting and summaries, automated monitoring wired into your tools.']}],
  ['cloud',{fr:['Cloud','Bases de données, connexion Google, paiements, fonctions serveur, sauvegardes et hébergement.'],en:['Cloud','Databases, Google sign-in, payments, server functions, backups and hosting.']}],
  ['tool',{fr:['Outils internes','Google Sheets, AppSheet, Power Apps, automatisations : vos tableurs deviennent de vrais outils.'],en:['Internal tools','Google Sheets, AppSheet, Power Apps, automation: your spreadsheets become real tools.']}],
  ['mail',{fr:['Email et domaines','Nom de domaine, adresses pro, envoi automatique de factures, SMS, newsletters.'],en:['Email and domains','Domain names, business addresses, automatic invoice delivery, SMS, newsletters.']}]
];
const P = [
  {id:'surfrider',name:'Surfrider Foundation Sénégal',cat:'site',img:'img/surfrider.jpg',url:'https://quentin-ravignan.github.io/surfrider/',tags:['Carte / Map','Wave','Google Sheets','AppSheet','WO · FR · EN'],
   fr:{kind:'Site associatif + espace membres',for:'Une association de protection du littoral à Dakar, ses bénévoles, ses partenaires et le grand public.',
     feat:["Carte en direct de la qualité de l'eau sur 6 plages de Dakar, avec l'historique des prélèvements",'Site en wolof, français et anglais','Boutique avec paiement Wave, commandes sur WhatsApp','Espace membres avec connexion Google : finances, tableau de bord et trésorerie, gestion des projets','Veille automatique des actualités et des financements, mise à jour chaque jour','Un jeu de surf en 3D pour sensibiliser']},
   en:{kind:'Non-profit website + members area',for:'A coastal protection non-profit in Dakar, its volunteers, its partners and the public.',
     feat:['Live map of water quality on 6 Dakar beaches, with sampling history','Website in Wolof, French and English','Shop with Wave mobile payment, orders via WhatsApp','Members area with Google sign-in: finances, dashboard and cash flow, project management','Automated news and funding monitoring, updated daily','A 3D surf game to raise awareness']}},
  {id:'ravignan',name:'Domaine de Ravignan',cat:'app',img:'img/ravignan.jpg',url:'https://app.armagnac-ravignan.com/',tags:['Supabase','SumUp','PWA','SMS'],
   fr:{kind:'Application de caisse et de gestion',for:"Une maison d'armagnac familiale : les vendeurs sur les ventes privées et les administrateurs du domaine.",
     feat:['Caisse et stock des ventes privées, sur téléphone','Factures numérotées envoyées automatiquement par email ou SMS','Paiement par carte avec SumUp, avoirs et remboursements','Fichier clients, prospection B2B et tableau de bord des ventes',"Remerciements et demandes d'avis envoyés une semaine après chaque vente",'Connexion Google ou email, droits par rôle'],
     priv:"Application privée : l'adresse mène à l'écran de connexion."},
   en:{kind:'Point of sale and management app',for:'A family-owned armagnac house: sellers at private sales and the estate administrators.',
     feat:['Point of sale and stock for private sales, on a phone','Numbered invoices sent automatically by email or SMS','Card payments with SumUp, credit notes and refunds','Customer file, B2B prospecting and sales dashboard','Thank-you and review requests sent one week after each sale','Google or email sign-in, role-based access'],
     priv:'Private app: the link opens the sign-in screen.'}},
  {id:'alab',name:'Alab Partners',cat:'site',img:'img/alab.jpg',url:'https://quentin-ravignan.github.io/AlabPartners/',tags:['EN · FIL','Google Drive','Excel'],
   fr:{kind:'Site de cabinet + espace privé',for:'Un cabinet de conseil en éducation aux Philippines, ses clients institutionnels et ses bailleurs.',
     feat:['Site vitrine bilingue anglais / filipino avec vidéo plein écran',"Espace privé avec connexion Google : projets, finances, appels d'offres, vivier de talents",'Import du classeur Excel des finances dans un Google Sheet partagé',"Veille quotidienne des appels d'offres éducation en Asie"]},
   en:{kind:'Consultancy website + private workspace',for:'An education consultancy in the Philippines, its institutional clients and donors.',
     feat:['Bilingual English / Filipino website with a full-screen video','Private workspace with Google sign-in: projects, finances, tenders, talent pool','Import of the finance Excel workbook into a shared Google Sheet','Daily monitoring of education tenders across Asia']}},
  {id:'cocolove',name:'Cocolove',cat:'site',img:'img/cocolove.jpg',url:'https://quentin-ravignan.github.io/Cocolove/',tags:['Illustration','Live weather','Map','EN · FIL'],
   fr:{kind:'Site de parrainage',for:'Une ferme familiale de cocotiers nains à Mindanao et les parrains qui veulent la soutenir.',
     feat:["Adoption d'un cocotier avec trois formules, de 1 à 10 $ par mois",'Votre arbre en « tamagotchi » : nom, croissance, première récolte','Météo en direct de la ferme et caméra','Carte satellite de la parcelle','Site en anglais et en filipino']},
   en:{kind:'Sponsorship website',for:'A family farm of dwarf coconut trees in Mindanao and the sponsors who support it.',
     feat:['Adopt a coconut tree with three plans, from $1 to $10 a month','Your tree as a "tamagotchi": name, growth, first harvest','Live farm weather and camera','Satellite map of the plot','Website in English and Filipino']}},
  {id:'roulettes',name:'Roulettes Club',cat:'site',img:'img/roulettes.jpg',url:'https://roulettes.club/',tags:['Firebase','Animation','Games'],
   fr:{kind:'Site de club + espace adhérents',for:'Un club de skate pour les filles à Paris 19e, les familles des riders et la coach.',
     feat:["Une rue illustrée qu'on explore : le club, les cours, le shop, les spots",'Inscriptions en ligne, fiche famille et personnes autorisées à récupérer les enfants','Charte du club en vidéo animée, signée en ligne','Espace adhérents : riders, paiements, tarifs, partenaires','Mini-jeux de skate et plan des spots']},
   en:{kind:'Club website + members area',for:"A girls' skateboarding club in Paris, the riders' families and the coach.",
     feat:['An illustrated street to explore: the club, classes, shop, spots','Online sign-up, family file and people allowed to pick children up','Club charter as an animated video, signed online','Members area: riders, payments, prices, partners','Skate mini-games and a map of spots']}},
  {id:'foxerie',name:'Foxerie',cat:'app',img:'',url:'',tags:['Google Sheets','Apps Script'],
   fr:{kind:'Application de maison',for:"Un couple qui vient d'acheter une maison et partage le quotidien, le budget et les travaux.",
     feat:["Tâches à deux, chacun sa colonne et une pour l'artisan",'Budget commun et suivi des comptes',"Montage financier de l'achat, prêt et factures de travaux",'Suivi des heures de babysitting, déclarées depuis le téléphone'],priv:'Application privée : aperçu redessiné, sans les données du foyer.'},
   en:{kind:'Home app',for:'A couple who just bought a house and share daily chores, budget and renovation.',
     feat:['Shared chores, one column each and one for the contractor','Joint budget and account tracking','Purchase financing, mortgage and renovation invoices','Babysitting hours, logged from a phone'],priv:"Private app: redrawn preview, without the household's data."}},
  {id:'diamant',name:'Diamant',cat:'app',img:'img/diamant.jpg',phone:true,url:'https://quentin-ravignan.github.io/diamant/',tags:['Vision AI','Firebase','Map','Mobile'],
   fr:{kind:'Application mobile pour disquaires',for:'Les amateurs de vinyles qui chinent, et les disquaires de quartier.',
     feat:["Recherche d'albums dans tout le catalogue iTunes","Scan d'une pochette : la photo suffit à reconnaître l'album (IA de vision)",'Discothèque personnelle synchronisée sur votre compte','Carte des disquaires proches (OpenStreetMap)','Liens directs vers Discogs, Leboncoin et Fnac']},
   en:{kind:'Mobile app for record lovers',for:'Vinyl lovers who dig for records, and neighbourhood record shops.',
     feat:['Album search across the whole iTunes catalogue','Scan a sleeve: a photo is enough to recognise the album (vision AI)','Personal record collection synced to your account','Map of nearby record shops (OpenStreetMap)','Direct links to Discogs, Leboncoin and Fnac']}},
  {id:'sba',name:'SBA vs Michel',cat:'jeu',img:'img/sba.jpg',url:'https://quentin-ravignan.github.io/SBA/',tags:['WebGL','Online multiplayer','Game'],
   fr:{kind:'Jeu de combat en 3D',for:'La Surf & Beer Association : un jeu pour le groupe, ses soirées et ses blagues.',
     feat:['Combats en 3D dans le navigateur, avec les membres du club en personnages',"Solo contre l'ordinateur, duo sur le même écran ou duo en ligne",'Phase de surf, puis bagarre au bar','Coups spéciaux, voix, boutique de planches et plusieurs spots']},
   en:{kind:'3D fighting game',for:'The Surf & Beer Association: a game for the crew, its parties and its jokes.',
     feat:['3D fights in the browser, with club members as characters','Solo against the computer, two players on one screen or online','A surf round, then a bar brawl','Special moves, voices, a board shop and several spots']}}
];

const $ = (id) => document.getElementById(id) || document.createElement('div');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch {} } };
let lang = ['fr','en'].includes(store.get('lang')) ? store.get('lang') : ((navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en');
let brand = NAMES.includes(store.get('brand')) ? store.get('brand') : NAMES[0];
const t = (k) => T[lang][k];
const fill = (s) => s.replace(/\{B\}/g, '<span data-brand>' + esc(brand) + '</span>').replace(/\{b\}/g, esc(brand));
const eur = (n) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-IE', {style:'currency',currency:'EUR',maximumFractionDigits:0}).format(Math.round(n));

/* ---------- Pluie de code ---------- */
const cv = $('rain'), cx = cv.getContext('2d');
const GL = 'アカサタナハマヤラワイキシチニヒミリウクスツヌフムユルエケセテネヘメレオコソトノホモヨロ0123456789QFACTORY<>/{}=+*';
let cols = [], fs = 16, W = 0, H = 0, burst = 0;
function size(){ const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W*d; cv.height = H*d; cx.setTransform(d,0,0,d,0,0); fs = W < 600 ? 13 : 16; cols = Array.from({length: Math.ceil(W/fs)}, () => ({y: Math.random()*-H/fs, v: .35 + Math.random()*.75})); cx.fillStyle = '#020a1c'; cx.fillRect(0,0,W,H); }
function rain(){
  cx.fillStyle = 'rgba(2,10,28,.09)'; cx.fillRect(0,0,W,H);
  cx.font = '600 ' + fs + 'px "JetBrains Mono", monospace';
  for (let i = 0; i < cols.length; i++) {
    const c = cols[i], x = i*fs, y = c.y*fs;
    cx.fillStyle = burst > 0 && Math.random() < .5 ? '#ff6b79' : '#d4e6ff';
    cx.shadowColor = '#2f7bff'; cx.shadowBlur = 8;
    cx.fillText(GL[(Math.random()*GL.length)|0], x, y);
    cx.shadowBlur = 0; cx.fillStyle = 'rgba(47,123,255,.75)';
    cx.fillText(GL[(Math.random()*GL.length)|0], x, y - fs);
    c.y += c.v * (burst > 0 ? 2.2 : 1);
    if (y > H && Math.random() > .975) { c.y = 0; c.v = .35 + Math.random()*.75; }
  }
  if (burst > 0) burst--;
}
size(); addEventListener('resize', size);
if (reduce) { for (let k = 0; k < 60; k++) rain(); }
else { let last = 0; const loop = (ts) => { if (ts - last > 33 && !document.hidden) { rain(); last = ts; } requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

/* ---------- Effets texte ---------- */
function scramble(el, text){
  if (reduce) { el.textContent = text; return; }
  const chars = 'アカサタナ01<>/#*QFX'; let f = 0; const total = 22;
  clearInterval(el._t);
  el._t = setInterval(() => {
    f++;
    el.textContent = text.split('').map((c,i) => c === ' ' ? ' ' : (i < (f/total)*text.length ? c : chars[(Math.random()*chars.length)|0])).join('');
    if (f >= total) { clearInterval(el._t); el.textContent = text; }
  }, 35);
}
let typeT;
function typeLine(){
  const el = $('type'), txt = t('type').replace(/\{b\}/g, brand);
  clearInterval(typeT);
  if (reduce) { el.textContent = txt; return; }
  let i = 0; el.textContent = '';
  typeT = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(typeT); }, 22);
}

/* ---------- Rendu des textes ---------- */
function applyText(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = fill(t(el.dataset.i18n)); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  document.querySelectorAll('[data-brand]').forEach(el => el.textContent = brand);
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
  $('chips').setAttribute('aria-label', t('catsAria'));
  $('svc').innerHTML = SERVICES.map(([i,d]) => '<article>' + ICON[i] + '<h3>' + d[lang][0] + '</h3><p>' + d[lang][1] + '</p></article>').join('');
  $('strip').innerHTML = P.filter(p => p.img && !p.phone).map(p => '<a href="projets.html#pr-' + p.id + '"><div class="shot"><img loading="lazy" src="' + p.img + '" alt=""></div><span>' + esc(p.name) + '</span><small>' + esc(p[lang].kind) + '</small></a>').join('');
  $('auList').innerHTML = t('auItems').map(([b,x]) => '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg><div><b>' + esc(b) + '</b><span>' + esc(x) + '</span></div></li>').join('');
  $('track').innerHTML = t('track').map(([b,s]) => '<li><b>' + esc(b) + '</b><span>' + esc(s) + '</span></li>').join('');
  const whenVal = document.querySelector('#when input:checked')?.dataset.i ?? '0';
  $('when').innerHTML = t('when').map((w,i) => '<label><input type="radio" name="when" value="' + esc(w) + '" data-i="' + i + '"' + (String(i) === whenVal ? ' checked' : '') + '>' + esc(w) + '</label>').join('');
  const checked = new Set([...document.querySelectorAll('#needs input:checked')].map(i => i.value));
  const init = checked.size ? checked : picked;
  $('needs').innerHTML = NEEDS.map(n => '<label><input type="checkbox" value="' + n.id + '"' + (init.has(n.id) ? ' checked' : '') + '><span><b>' + esc(n[lang][0]) + '</b><small>' + esc(n[lang][1]) + '</small></span></label>').join('');
  const pk = new Set([...document.querySelectorAll('#pick input:checked')].map(i => i.dataset.k));
  $('pick').innerHTML = SERVICES.map(([k,d]) => '<label><input type="checkbox" data-k="' + k + '" value="' + esc(d[lang][0]) + '"' + (pk.has(k) ? ' checked' : '') + '>' + esc(d[lang][0]) + '</label>').join('');
  renderList(); renderTiles(); typeLine(); if (typeof setTitle === 'function') setTitle();
  if (!$('blue').hidden) renderQuote();
}

/* ---------- Nom et langue ---------- */
const sel = $('brandSel');
sel.innerHTML = NAMES.map(n => '<option>' + esc(n) + '</option>').join('');
sel.value = brand;
sel.addEventListener('change', () => { burst = 30; brand = sel.value; store.set('brand', brand); applyText(); scramble($('h1'), brand); });
document.querySelector('.lang').addEventListener('click', (e) => {
  const b = e.target.closest('[data-l]'); if (!b || b.dataset.l === lang) return;
  lang = b.dataset.l; store.set('lang', lang); burst = 20; applyText();
  document.querySelectorAll('[data-scr]').forEach(el => scramble(el, el.textContent));
});

/* ---------- Projets ---------- */
const CATS = ['tous','site','app','jeu'];
let cat = 'tous';
const mock = () => '<div class="mock" role="img" aria-label="' + esc(t('mockAria')) + '"><header>Foxerie</header><div class="cols">' + (lang === 'fr' ? ['À faire','À deux','Travaux'] : ['To do','Together','Renovation']).map((x,k) => '<div class="col"><b>' + x + '</b><i></i><i class="d"></i><i></i>' + (k===1?'<i></i><i class="d"></i>':'') + '</div>').join('') + '</div></div>';
const visual = (p) => '<div class="shot' + (p.phone?' phone':'') + '">' + (p.img ? '<img loading="lazy" src="' + p.img + '" alt="' + esc(t('shotAlt') + p.name) + '">' : mock()) + '</div>';
function renderList(){
  $('chips').innerHTML = CATS.map((k,i) => '<button class="chip" type="button" data-c="' + k + '" aria-pressed="' + (k===cat) + '">' + t('cats')[i] + '</button>').join('');
  $('list').innerHTML = P.filter(p => cat==='tous' || p.cat===cat).map(p => { const L = p[lang];
    return '<article class="proj" id="pr-' + p.id + '">' + visual(p) + '<div>' +
    '<span class="kind">' + esc(L.kind) + '</span><h3>' + esc(p.name) + '</h3>' +
    '<p class="for"><b>' + t('forWho') + '</b> ' + esc(L.for) + '</p>' +
    '<ul>' + L.feat.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' +
    '<div class="tags">' + p.tags.map(x => '<span>' + esc(x) + '</span>').join('') + '</div>' +
    (p.url ? '<a class="btn" href="' + p.url + '" target="_blank" rel="noopener">' + t('online') + '</a>' : '') +
    (L.priv ? '<p class="priv" style="margin-top:12px">' + esc(L.priv) + '</p>' : '') + '</div></article>'; }).join('');
}
$('chips').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c; renderList(); });

/* ---------- Pilules ---------- */
const blue = $('blue'), red = $('red');
function choose(which){
  burst = 40;
  $('pillBlue').setAttribute('aria-pressed', which === 'blue');
  $('pillRed').setAttribute('aria-pressed', which === 'red');
  blue.hidden = which !== 'blue'; red.hidden = which !== 'red';
  if (which === 'blue') renderQuote();
  (which === 'blue' ? blue : red).scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'start'});
}
$('pillBlue').addEventListener('click', () => choose('blue'));
$('pillRed').addEventListener('click', () => choose('red'));

/* ---------- Questionnaire et devis ---------- */
const saved = (() => { try { return JSON.parse(store.get('quiz') || '{}'); } catch { return {}; } })();
const picked = new Set(saved.needs || ['mail','site','cloud']);
if (saved.n) { $('empN').value = saved.n; $('empR').value = Math.min(200, saved.n); }
function headcount(){ const n = Math.round(Number($('empN').value)); return Math.min(2000, Math.max(1, isFinite(n) ? n : 1)); }
function renderQuote(){
  if (!document.getElementById('quiz')) return;
  const n = headcount();
  const L = NEEDS.filter(x => document.querySelector('#needs input[value="' + x.id + '"]')?.checked).map(x => ({...x, cost: x.base + x.perUser*n}));
  const sub = L.reduce((s,x) => s + x.cost, 0), disc = DISCOUNT(n), tot = sub*(1-disc);
  const when = document.querySelector('#when input:checked')?.value || t('when')[0];
  store.set('quiz', JSON.stringify({n, needs: L.map(x => x.id)}));
  if (!L.length) { $('quote').innerHTML = '<p class="empty">' + t('qEmpty') + '</p>'; return; }
  const detail = (x) => [x.base ? eur(x.base) + ' ' + t('qFlat') : '', x.perUser ? eur(x.perUser) + ' × ' + n + ' ' + t('qPers') : ''].filter(Boolean).join(' + ');
  $('quote').innerHTML =
    '<div><p class="prompt">' + t('qFor')(n) + '</p><table style="margin-top:10px"><thead><tr><th>' + t('qSvc') + '</th><th class="n">' + t('qMonth') + '</th></tr></thead><tbody>' +
    L.map(x => '<tr><td>' + esc(x[lang][0]) + '<small>' + detail(x) + '</small></td><td class="n">' + eur(x.cost) + '</td></tr>').join('') +
    (disc ? '<tr><td>' + t('qDisc')(n >= 50 ? 50 : 20) + '<small>−' + Math.round(disc*100) + ' %</small></td><td class="n">−' + eur(sub*disc) + '</td></tr>' : '') +
    '</tbody></table><p class="note">' + esc(t('qNote')(when)) + '</p></div>' +
    '<div class="total"><p>' + fill(t('qSub')) + '</p><div class="big">' + eur(tot) + '</div><p>' + t('qPer')(eur(tot/n)) + '</p>' +
    '<ul>' + t('qIncl').map(x => '<li>' + x + '</li>').join('') + '</ul>' +
    '<div class="cta" style="margin-top:8px"><button class="btn main" type="button" id="sendQ">' + t('qOk') + '</button><button class="btn" type="button" id="copyQ">' + t('qCopy') + '</button></div><div class="out" id="qOut" aria-live="polite"></div></div>';
  const text = () => t('qMsg')(brand, n, L.map(x => x[lang][0]).join(', '), when, eur(tot));
  $('sendQ').onclick = () => send(text(), $('qOut'));
  $('copyQ').onclick = () => copy(text(), $('qOut'));
}
$('empR').addEventListener('input', () => { $('empN').value = $('empR').value; renderQuote(); });
$('empN').addEventListener('input', () => { $('empR').value = Math.min(200, headcount()); renderQuote(); });
$('quiz').addEventListener('change', renderQuote);
$('quiz').addEventListener('submit', (e) => e.preventDefault());

/* ---------- Envoi : WhatsApp, sinon copie ---------- */
function openLink(href){ const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.click(); }
function send(text, out){
  out.classList.add('on');
  openLink('https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(text));
  out.textContent = t('waOpen') + '\n\n' + text;
}
async function copy(text, out){ out.classList.add('on'); try { await navigator.clipboard.writeText(text); out.textContent = text + '\n\n' + t('copied'); } catch { out.textContent = text + '\n\n' + t('selectCopy'); } }
$('auBtn').addEventListener('click', () => send(t('auMsg')(brand), $('auOut')));
$('redForm').addEventListener('submit', (e) => { e.preventDefault(); send(t('redMsg')($('redMail').value.trim()), $('redOut')); });

/* ---------- Contact ---------- */
const phone = (n) => '+' + n.replace(/^33(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, '33 $1 $2 $3 $4 $5');
function renderTiles(){
  const d = t('tiles'), mail = email();
  const tiles = [
    ['in','LinkedIn', 'linkedin.com/in/quentin-de-ravignan', CONTACT.linkedin, d[0]],
    ['wa','WhatsApp', phone(CONTACT.whatsapp), 'https://wa.me/' + CONTACT.whatsapp, d[1]],
    ['mail','Email', mail, 'mailto:' + mail, d[2]]
  ];
  $('tiles').innerHTML = tiles.map(([i,ti,v,h,ds]) => '<a class="tile" href="' + esc(h) + '" target="_blank" rel="noopener">' + ICON[i] + '<h3>' + ti + '</h3><p>' + ds + '</p><p style="color:var(--ink);margin-top:10px;font-family:var(--mono)">' + esc(v) + '</p></a>').join('');
}
const compose = () => {
  const s = [...document.querySelectorAll('#pick input:checked')].map(i => i.value), m = $('msg').value.trim();
  return t('hello') + '\n' + (s.length ? t('interest') + s.join(', ') + '.\n' : '') + (m ? '\n' + m + '\n' : '') + '\n' + t('bye');
};
$('brief').addEventListener('submit', (e) => { e.preventDefault(); send(compose(), $('out')); });
$('copy').addEventListener('click', () => copy(compose(), $('out')));

/* ---------- Pages et transition Matrix ---------- */
const nav = $('nav');
const page = document.body.dataset.page || 'accueil';
function setTitle(){ document.title = page === 'projets' ? t('navProj') + ' · ' + brand : page === 'contact' ? t('navContact') + ' · ' + brand : brand; }
document.querySelectorAll('.links a').forEach(a => { if (a.dataset.p === page) a.setAttribute('aria-current','page'); });
function onScroll(){ nav.classList.toggle('solid', scrollY > 40 || page !== 'accueil'); }
addEventListener('scroll', onScroll, {passive:true});
const fillRain = () => cols.forEach(c => { c.y = Math.random()*H/fs; });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
  if (u.pathname === location.pathname && !u.hash) { e.preventDefault(); return; }
  e.preventDefault();
  if (reduce) { location.href = u.href; return; }
  try { sessionStorage.setItem('warp', '1'); } catch {}
  fillRain(); burst = 40; document.body.classList.add('warp');
  setTimeout(() => { location.href = u.href; }, 1000);
});
addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('warp'); });
let arrived = false; try { arrived = sessionStorage.getItem('warp') === '1'; sessionStorage.removeItem('warp'); } catch {}
if (arrived && !reduce) { fillRain(); burst = 25; document.body.classList.add('warp'); setTimeout(() => document.body.classList.remove('warp'), 250); }
applyText();
setTitle(); onScroll();
document.querySelectorAll('[data-scr]').forEach(el => scramble(el, el.textContent));
if (location.hash.startsWith('#pr-')) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 80);

/* ---------- Intro sur écran noir ---------- */
const intro = $('intro');
let introDone = false;
function endIntro(){
  if (introDone) return; introDone = true;
  try { sessionStorage.setItem('intro', '1'); } catch {}
  document.body.classList.remove('intro');
  intro.classList.add('out'); burst = 45;
  setTimeout(() => intro.remove(), 1300);
  scramble($('h1'), brand); typeLine();
}
let seen = false; try { seen = sessionStorage.getItem('intro') === '1'; } catch {}
if (reduce || seen || !document.getElementById('intro')) { intro.remove(); introDone = true; scramble($('h1'), brand); try { sessionStorage.setItem('intro', '1'); } catch {} }
else {
  document.body.classList.add('intro');
  $('skip').textContent = t('skip');
  intro.addEventListener('click', endIntro);
  addEventListener('keydown', function k(){ removeEventListener('keydown', k); endIntro(); });
  clearInterval(typeT); $('type').textContent = '';
  const box = $('lines'), L = t('intro');
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  (async () => {
    await wait(900);
    for (const line of L) {
      if (introDone) return;
      const p = document.createElement('p'); p.className = 'cur'; box.appendChild(p);
      for (let i = 1; i <= line.length && !introDone; i++) { p.textContent = line.slice(0, i); await wait(45 + Math.random()*55); }
      await wait(line === L[L.length-1] ? 1100 : 750);
      p.className = '';
    }
    endIntro();
  })();
}
}
