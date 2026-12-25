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
  {id:'mail',  base:0,  perUser:6, fr:['Emails','Adresses à votre nom de domaine, agendas partagés'], en:['Emails','Addresses on your own domain, shared calendars'],pt:['E-mails','Endereços no seu próprio domínio, agendas compartilhadas']},
  {id:'site',  base:59, perUser:0, fr:['Site web / app public','Vitrine, boutique ou app pour vos clients, hébergé et mis à jour'], en:['Public website / app','Showcase, shop or customer app, hosted and kept up to date'],pt:['Site / app público','Institucional, loja ou app para clientes, hospedado e sempre atualizado']},
  {id:'rh',    base:79, perUser:3, fr:['App RH','Congés, notes de frais, arrivées et départs'], en:['HR app','Leave, expenses, onboarding and offboarding'],pt:['App de RH','Férias, despesas, admissões e desligamentos']},
  {id:'fin',   base:99, perUser:2, fr:['App Finance','Factures, dépenses, tableaux de bord'], en:['Finance app','Invoices, spending, dashboards'],pt:['App financeiro','Faturas, despesas, painéis']},
  {id:'crm',   base:69, perUser:4, fr:['CRM et ventes','Clients, devis, relances, caisse'], en:['CRM and sales','Customers, quotes, follow-ups, point of sale'],pt:['CRM e vendas','Clientes, orçamentos, follow-ups, caixa']},
  {id:'cloud', base:0,  perUser:4, fr:['Cloud et sauvegardes','Fichiers partagés, sauvegardes chaque nuit'], en:['Cloud and backups','Shared files, nightly backups'],pt:['Nuvem e backups','Arquivos compartilhados, backups toda noite']},
  {id:'ia',    base:49, perUser:5, fr:['Assistant IA','Un assistant qui connaît vos documents et vos outils'], en:['AI assistant','An assistant that knows your documents and tools'],pt:['Assistente de IA','Um assistente que conhece seus documentos e ferramentas']},
  {id:'help',  base:0,  perUser:8, fr:['Support et sécurité','Comptes, accès, double authentification, assistance'], en:['Support and security','Accounts, access, two-factor sign-in, help desk'],pt:['Suporte e segurança','Contas, acessos, verificação em duas etapas, suporte']}
];
const DISCOUNT = (n) => n >= 50 ? .15 : n >= 20 ? .10 : 0;

/* ---------- Textes FR / EN ({b} = nom de l'entreprise) ---------- */
const T = {
fr:{team:'Espace équipe',navTech:'Technos',techPrompt:'cat ./stack',techTitle:'Technologies',
 techLede:"Nous travaillons en vibe coding : nous décrivons à une IA de code ce que vous voulez, puis nous relisons, testons et mettons en ligne. Ce qui prenait des mois se fait en quelques jours. Et nous ne réinventons rien : nous assemblons les services que vous utilisez déjà.",
 why:[['Vibe coding','Claude écrit le code avec nous. Nous gardons la main sur l\'architecture, la sécurité et la qualité.'],['Rien à réinventer','Emails, paiements, cartes, messagerie, stockage : tout existe déjà. Nous branchons les meilleurs services entre eux.'],['Des connecteurs partout','API et connecteurs MCP relient vos outils entre eux et à l\'IA : un assistant qui lit vos emails, remplit vos tableurs, répond sur WhatsApp.'],['Vos comptes, votre nom','Les outils sont créés sur vos comptes. Si vous partez, tout reste chez vous.']],
 stackCats:['IA','Google, Microsoft, Apple et bureautique','Messagerie et réseaux','Cloud et données','Paiement et commerce','Automatisation et connecteurs','Sites et design'],
 techNote:'Les marques et logos cités appartiennent à leurs propriétaires. Nous les utilisons pour nos clients ; nous ne sommes affiliés à aucun d\'entre eux.',navHome:'Accueil',navProj:'Projets',navContact:'Contactez-nous',intro:['Système en ligne.','Votre informatique pourrait être plus simple.','Un autre choix existe.','Entrez.'],skip:'Passer',sound:'Activer le son',nameLabel:"nom de l'entreprise",ctaPill:'Choisir votre pilule',ctaProj:'Voir les projets',
 st1:'projets réalisés',st2:'langues livrées',st3:'pays',st3v:'France · Sénégal · Philippines · Portugal',st4:'premier écran',st4v:'en quelques jours',
 type:'{b} conçoit, code et fait tourner vos sites, apps, IA, cloud et emails. Un abonnement mensuel, un seul interlocuteur.',
 choicePrompt:"un choix s'impose",choiceTitle:'Vous restez chez votre fournisseur actuel, ou vous passez chez {B}&nbsp;?',
 blueT:'Pilule bleue',blueD:'Je passe chez {B}. Montrez-moi ce que cela coûterait.',redT:'Pilule rouge',redD:'Je reste avec mon fournisseur actuel.',
 quizPrompt:'devis express, en 30 secondes',qEmp:'Combien de personnes dans votre équipe&nbsp;?',qEmpAria:'Nombre de personnes',qNeeds:'De quoi avez-vous besoin&nbsp;?',qCli:'Combien de clients avez-vous&nbsp;?',
 cli:['Moins de 100','100 à 1 000','1 000 à 10 000','Plus de 10 000'],
 redPrompt:'choix enregistré',redTitle:'Dommage. Vous auriez pu économiser.',redText:"Si vous changez d'avis, laissez votre email : nous reprendrons contact quand vous voudrez, sans engagement.",redLabel:'Votre email',redPh:'vous@entreprise.com',redBtn:'Être recontacté',
 auBadge:'Offert',auTitle:'Audit de cybersécurité gratuit pour votre entreprise',auText:'En une heure, nous passons en revue les points qui exposent le plus les petites structures, et vous recevez une synthèse claire avec les actions prioritaires. Sans engagement.',auBtn:'Demander mon audit gratuit',contactUs:'Contactez-nous',
 auItems:[['Emails','Usurpation, réglages SPF, DKIM et DMARC, hameçonnage'],['Comptes et mots de passe','Double authentification, comptes partagés, anciens accès'],['Sauvegardes','Ce qui est sauvegardé, où, et si la restauration fonctionne'],['Site web et nom de domaine','Certificat, mises à jour, renouvellement du domaine'],['Postes et téléphones','Mises à jour, chiffrement, appareils perdus']],
 auMsg:(b) => 'Bonjour,\nJe souhaite un audit de cybersécurité gratuit de mon entreprise avec ' + b + '.\nEntreprise :\nNombre de personnes :\n\nMerci !',
 svcTitle:'Ce que nous fabriquons',svcLede:"Un seul interlocuteur pour l'idée, le design, le code et l'hébergement.",lastTitle:'Derniers projets',allProj:'Tous les projets',
 projPrompt:'ls ./projets',projTitle:'Projets',projLede:'Associations, entreprises familiales, cabinets, clubs, énergie solaire, apps personnelles et jeux.',
 whoTitle:'Qui est derrière {B}',
 bio1:"{B}, c'est une petite équipe d'experts du numérique et de développeurs. Nous concevons, codons et faisons tourner des outils utilisés chaque jour, des grandes organisations internationales aux petites structures.",
 bio2:"Notre expérience couvre la transformation numérique, les applications métier et l'IA, le paiement mobile et la fintech, sur plusieurs continents. Nous savons livrer des outils qui fonctionnent sur le terrain, pas seulement en démonstration.",
 bio3:"Associations, entreprises familiales, cabinets, clubs ou PME : nous travaillons en petit comité, avec un interlocuteur unique, des cycles courts et des outils qui restent à votre nom.",
 track:[['Apps, automatisations et agents IA','Low-code, données, IA générative, en production sur le terrain'],['Paiement mobile et fintech','Déploiements dans plusieurs pays et sur plusieurs continents'],['Produit et développement','Product Owners et développeurs, de la feuille de route à la mise en ligne'],['Cloud, sécurité et support','Comptes, accès, sauvegardes et assistance au quotidien']],
 tiles:['Notre réseau et nos recommandations','Le plus rapide pour un premier échange','Pour un cahier des charges ou un devis'],
 briefT:'Préparer votre message',briefD:'Cochez ce qui vous intéresse, décrivez votre projet en deux lignes : le message est prêt pour WhatsApp ou à copier dans un email.',
 msgLabel:'Votre projet en quelques mots',msgPh:'Ex. : un site pour notre association avec une boutique et un espace membres.',sendWa:'Ouvrir dans WhatsApp',copyMsg:'Copier le message',
 foot1:'{b} · Paris · Bordeaux · São Paulo · Lisbonne',offices:'Nos bureaux',officesV:'Paris · Bordeaux · São Paulo · Lisbonne',foot2:'Tarifs indicatifs, hors taxes.',
 cats:['Tous','Sites','Applications','Jeux'],catsAria:'Filtrer les projets',forWho:'Pour qui :',online:'Voir en ligne ↗',
 qFor:(n) => 'devis pour ' + n + ' personne' + (n>1?'s':''),qSvc:'Service',qMonth:'Par mois',qFlat:'forfait',qPers:'pers.',
 qDisc:(k) => 'Remise équipe de ' + k + ' personnes et plus',qNote:(w) => 'Tarifs indicatifs hors taxes, à confirmer après un premier échange. Clients : ' + w.toLowerCase() + '.',
 qSub:'Votre abonnement {b}',qPer:(p) => 'par mois, hors taxes · soit ' + p + ' par personne',
 qIncl:['Mise en place incluse, sans frais de départ','Migration depuis votre fournisseur actuel','Engagement 12 mois, puis sans engagement','Un interlocuteur unique'],
 qOk:'Valider ce devis',qCopy:'Copier',qEmpty:'Cochez au moins un besoin pour voir votre devis.',
 qMsg:(b,n,L,w,t) => 'Bonjour,\nJe souhaite passer chez ' + b + '.\nÉquipe : ' + n + ' personne' + (n>1?'s':'') + '\nBesoins : ' + L + '\nClients : ' + w + '\nDevis indicatif : ' + t + ' HT / mois.\n\nPouvez-vous me recontacter ?',
 redMsg:(m) => "Bonjour,\nJ'ai pris la pilule rouge, mais je veux bien être recontacté plus tard.\nMon email : " + m,
 hello:'Bonjour,',interest:'Je suis intéressé·e par : ',bye:'À bientôt !',
 waOpen:"WhatsApp s'ouvre avec votre message. Sinon, copiez-le :",copied:'Copié.',selectCopy:'Sélectionnez le texte pour le copier.',mockAria:"Aperçu redessiné de l'application Foxerie",shotAlt:"Capture d'écran de ",illus:'Illustration',solarAlt:"Illustration d'une centrale solaire"},
en:{team:'Team area',navTech:'Tech',techPrompt:'cat ./stack',techTitle:'Technologies',
 techLede:'We work with vibe coding: we describe what you want to an AI coding assistant, then review, test and ship. What used to take months takes days. And we reinvent nothing: we put together the services you already use.',
 why:[['Vibe coding','Claude writes the code with us. We stay in charge of architecture, security and quality.'],['Nothing to reinvent','Email, payments, maps, messaging, storage: it all exists. We wire the best services together.'],['Connectors everywhere','APIs and MCP connectors link your tools to each other and to AI: an assistant that reads your email, fills your spreadsheets, answers on WhatsApp.'],['Your accounts, your name','Tools are built on your own accounts. If you leave, everything stays with you.']],
 stackCats:['AI','Google, Microsoft, Apple and office','Messaging and social','Cloud and data','Payments and commerce','Automation and connectors','Websites and design'],
 techNote:'Brands and logos belong to their owners. We use them for our clients; we are not affiliated with any of them.',navHome:'Home',navProj:'Projects',navContact:'Contact us',intro:['System online.','Your IT could be simpler.','Another choice exists.','Come in.'],skip:'Skip',sound:'Sound on',nameLabel:'company name',ctaPill:'Choose your pill',ctaProj:'See the projects',
 st1:'projects delivered',st2:'languages shipped',st3:'countries',st3v:'France · Senegal · Philippines · Portugal',st4:'first screen',st4v:'within days',
 type:'{b} designs, builds and runs your websites, apps, AI, cloud and email. One monthly subscription, one point of contact.',
 choicePrompt:'time to choose',choiceTitle:'Do you stay with your current provider, or switch to {B}?',
 blueT:'Blue pill',blueD:'I switch to {B}. Show me what it would cost.',redT:'Red pill',redD:'I stay with my current provider.',
 quizPrompt:'express quote, in 30 seconds',qEmp:'How many people are on your team?',qEmpAria:'Number of people',qNeeds:'What do you need?',qCli:'How many customers do you have?',
 cli:['Under 100','100 to 1,000','1,000 to 10,000','Over 10,000'],
 redPrompt:'choice saved',redTitle:'Too bad. You could have saved money.',redText:'If you change your mind, leave your email: we will get back in touch whenever you like, no strings attached.',redLabel:'Your email',redPh:'you@company.com',redBtn:'Get in touch later',
 auBadge:'Free',auTitle:'Get a free cyber security audit of your company',auText:'In one hour, we review the points that expose small organisations the most, and you get a clear summary with the priority actions. No strings attached.',auBtn:'Get my free audit',contactUs:'Contact us',
 auItems:[['Email','Spoofing, SPF, DKIM and DMARC settings, phishing'],['Accounts and passwords','Two-factor sign-in, shared accounts, old access'],['Backups','What is backed up, where, and whether restore works'],['Website and domain','Certificate, updates, domain renewal'],['Computers and phones','Updates, encryption, lost devices']],
 auMsg:(b) => 'Hello,\nI would like a free cyber security audit of my company with ' + b + '.\nCompany:\nNumber of people:\n\nThank you!',
 svcTitle:'What we build',svcLede:'One point of contact for the idea, the design, the code and the hosting.',lastTitle:'Latest projects',allProj:'All projects',
 projPrompt:'ls ./projects',projTitle:'Projects',projLede:'Non-profits, family businesses, consultancies, clubs, solar energy, personal apps and games.',
 whoTitle:'Who is behind {B}',
 bio1:'{B} is a small team of digital experts and developers. We design, build and run tools used every day, from large international organisations to small teams.',
 bio2:'Our experience spans digital transformation, business apps and AI, mobile money and fintech, across several continents. We know how to ship tools that work in the field, not just in a demo.',
 bio3:'Non-profits, family businesses, consultancies, clubs or SMEs: we work as a small team, with a single point of contact, short cycles and tools that stay in your name.',
 track:[['Apps, automation and AI agents','Low-code, data, generative AI, in production in the field'],['Mobile money and fintech','Rollouts in several countries and on several continents'],['Product and development','Product Owners and developers, from roadmap to launch'],['Cloud, security and support','Accounts, access, backups and day-to-day help']],
 tiles:['Our network and recommendations','The fastest way to a first chat','For a brief or a quote'],
 briefT:'Prepare your message',briefD:'Tick what interests you and describe your project in two lines: the message is ready for WhatsApp or to paste into an email.',
 msgLabel:'Your project in a few words',msgPh:'E.g. a website for our non-profit with a shop and a members area.',sendWa:'Open in WhatsApp',copyMsg:'Copy the message',
 foot1:'{b} · Paris · Bordeaux · São Paulo · Lisbon',offices:'Our offices',officesV:'Paris · Bordeaux · São Paulo · Lisbon',foot2:'Indicative prices, excluding VAT.',
 cats:['All','Websites','Apps','Games'],catsAria:'Filter projects',forWho:'Who it is for:',online:'See it live ↗',
 qFor:(n) => 'quote for ' + n + ' ' + (n>1?'people':'person'),qSvc:'Service',qMonth:'Per month',qFlat:'flat fee',qPers:'people',
 qDisc:(k) => 'Team discount, ' + k + ' people or more',qNote:(w) => 'Indicative prices excluding VAT, to be confirmed after a first call. Customers: ' + w.toLowerCase() + '.',
 qSub:'Your {b} subscription',qPer:(p) => 'per month, excl. VAT · ' + p + ' per person',
 qIncl:['Setup included, no upfront fee','Migration from your current provider','12-month commitment, then cancel anytime','A single point of contact'],
 qOk:'Accept this quote',qCopy:'Copy',qEmpty:'Tick at least one need to see your quote.',
 qMsg:(b,n,L,w,t) => 'Hello,\nI would like to switch to ' + b + '.\nTeam: ' + n + ' ' + (n>1?'people':'person') + '\nNeeds: ' + L + '\nCustomers: ' + w + '\nIndicative quote: ' + t + ' excl. VAT / month.\n\nCould you get back to me?',
 redMsg:(m) => 'Hello,\nI took the red pill, but I am happy to be contacted later.\nMy email: ' + m,
 hello:'Hello,',interest:'I am interested in: ',bye:'Talk soon!',
 waOpen:'WhatsApp opens with your message. Otherwise, copy it:',copied:'Copied.',selectCopy:'Select the text to copy it.',mockAria:'Redrawn preview of the Foxerie app',shotAlt:'Screenshot of ',illus:'Illustration',solarAlt:'Illustration of a solar power plant'},
pt:{team:'Área da equipe',navTech:'Tecnologia',techPrompt:'cat ./stack',techTitle:'Tecnologias',
 techLede:'Trabalhamos com vibe coding: descrevemos para uma IA de código o que você quer, depois revisamos, testamos e colocamos no ar. O que levava meses leva dias. E não reinventamos nada: juntamos os serviços que você já usa.',
 why:[['Vibe coding','O Claude escreve o código com a gente. Nós cuidamos da arquitetura, da segurança e da qualidade.'],['Nada a reinventar','E-mail, pagamentos, mapas, mensagens, armazenamento: tudo já existe. Nós conectamos os melhores serviços.'],['Conectores em todo lugar','APIs e conectores MCP ligam suas ferramentas entre si e à IA: um assistente que lê seus e-mails, preenche suas planilhas, responde no WhatsApp.'],['Suas contas, seu nome','As ferramentas ficam nas suas contas. Se você sair, tudo continua com você.']],
 stackCats:['IA','Google, Microsoft, Apple e escritório','Mensagens e redes','Nuvem e dados','Pagamento e comércio','Automação e conectores','Sites e design'],
 techNote:'As marcas e logos citados pertencem aos seus donos. Nós os usamos para nossos clientes; não somos afiliados a nenhum deles.',navHome:'Início',navProj:'Projetos',navContact:'Fale conosco',intro:['Sistema online.','Sua TI poderia ser mais simples.','Existe outra escolha.','Entre.'],skip:'Pular',sound:'Ativar o som',nameLabel:'nome da empresa',ctaPill:'Escolha sua pílula',ctaProj:'Ver os projetos',
 st1:'projetos realizados',st2:'idiomas entregues',st3:'países',st3v:'França · Senegal · Filipinas · Portugal',st4:'primeira tela',st4v:'em poucos dias',
 type:'{b} projeta, desenvolve e mantém seus sites, apps, IA, nuvem e e-mails. Uma assinatura mensal, um único contato.',
 choicePrompt:'hora de escolher',choiceTitle:'Você fica com seu fornecedor atual ou vem para a {B}?',
 blueT:'Pílula azul',blueD:'Eu mudo para a {B}. Mostre quanto custaria.',redT:'Pílula vermelha',redD:'Eu fico com meu fornecedor atual.',
 quizPrompt:'orçamento expresso, em 30 segundos',qEmp:'Quantas pessoas há na sua equipe?',qEmpAria:'Número de pessoas',qNeeds:'Do que você precisa?',qCli:'Quantos clientes você tem?',
 cli:['Menos de 100','100 a 1.000','1.000 a 10.000','Mais de 10.000'],
 redPrompt:'escolha registrada',redTitle:'Que pena. Você poderia ter economizado.',redText:'Se mudar de ideia, deixe seu e-mail: entraremos em contato quando você quiser, sem compromisso.',redLabel:'Seu e-mail',redPh:'voce@empresa.com',redBtn:'Quero ser contatado',
 auBadge:'Grátis',auTitle:'Auditoria de cibersegurança gratuita para sua empresa',auText:'Em uma hora, revisamos os pontos que mais expõem as pequenas organizações, e você recebe um resumo claro com as ações prioritárias. Sem compromisso.',auBtn:'Pedir minha auditoria gratuita',contactUs:'Fale conosco',
 auItems:[['E-mails','Falsificação, configurações SPF, DKIM e DMARC, phishing'],['Contas e senhas','Verificação em duas etapas, contas compartilhadas, acessos antigos'],['Backups','O que é salvo, onde, e se a restauração funciona'],['Site e domínio','Certificado, atualizações, renovação do domínio'],['Computadores e celulares','Atualizações, criptografia, aparelhos perdidos']],
 auMsg:(b) => 'Olá,\nGostaria de uma auditoria de cibersegurança gratuita da minha empresa com a ' + b + '.\nEmpresa:\nNúmero de pessoas:\n\nObrigado!',
 svcTitle:'O que fabricamos',svcLede:'Um único contato para a ideia, o design, o código e a hospedagem.',lastTitle:'Últimos projetos',allProj:'Todos os projetos',
 projPrompt:'ls ./projetos',projTitle:'Projetos',projLede:'Associações, empresas familiares, consultorias, clubes, energia solar, apps pessoais e jogos.',
 whoTitle:'Quem está por trás da {B}',
 bio1:'A {B} é uma pequena equipe de especialistas digitais e desenvolvedores. Projetamos, desenvolvemos e mantemos ferramentas usadas todos os dias, de grandes organizações internacionais a pequenas equipes.',
 bio2:'Nossa experiência abrange transformação digital, aplicativos de negócio e IA, pagamento móvel e fintech, em vários continentes. Sabemos entregar ferramentas que funcionam no campo, não só na demonstração.',
 bio3:'Associações, empresas familiares, consultorias, clubes ou PMEs: trabalhamos em equipe pequena, com um único contato, ciclos curtos e ferramentas que continuam em seu nome.',
 track:[['Apps, automações e agentes de IA','Low-code, dados, IA generativa, em produção no campo'],['Pagamento móvel e fintech','Implantações em vários países e continentes'],['Produto e desenvolvimento','Product Owners e desenvolvedores, do roadmap ao lançamento'],['Nuvem, segurança e suporte','Contas, acessos, backups e ajuda no dia a dia']],
 tiles:['Nossa rede e nossas recomendações','O jeito mais rápido de conversar','Para um briefing ou orçamento'],
 briefT:'Prepare sua mensagem',briefD:'Marque o que interessa e descreva seu projeto em duas linhas: a mensagem fica pronta para o WhatsApp ou para colar em um e-mail.',
 msgLabel:'Seu projeto em poucas palavras',msgPh:'Ex.: um site para nossa associação com loja e área de membros.',sendWa:'Abrir no WhatsApp',copyMsg:'Copiar a mensagem',
 foot1:'{b} · Paris · Bordeaux · São Paulo · Lisboa',offices:'Nossos escritórios',officesV:'Paris · Bordeaux · São Paulo · Lisboa',foot2:'Preços indicativos, sem impostos.',
 cats:['Todos','Sites','Aplicativos','Jogos'],catsAria:'Filtrar projetos',forWho:'Para quem:',online:'Ver no ar ↗',
 qFor:(n) => 'orçamento para ' + n + ' pessoa' + (n>1?'s':''),qSvc:'Serviço',qMonth:'Por mês',qFlat:'fixo',qPers:'pess.',
 qDisc:(k) => 'Desconto para equipes de ' + k + ' pessoas ou mais',qNote:(w) => 'Preços indicativos sem impostos, a confirmar após uma primeira conversa. Clientes: ' + w.toLowerCase() + '.',
 qSub:'Sua assinatura {b}',qPer:(p) => 'por mês, sem impostos · ' + p + ' por pessoa',
 qIncl:['Implantação incluída, sem taxa inicial','Migração do seu fornecedor atual','Compromisso de 12 meses, depois sem fidelidade','Um único contato'],
 qOk:'Aceitar este orçamento',qCopy:'Copiar',qEmpty:'Marque pelo menos uma necessidade para ver seu orçamento.',
 qMsg:(b,n,L,w,t) => 'Olá,\nGostaria de mudar para a ' + b + '.\nEquipe: ' + n + ' pessoa' + (n>1?'s':'') + '\nNecessidades: ' + L + '\nClientes: ' + w + '\nOrçamento indicativo: ' + t + ' sem impostos / mês.\n\nPodem entrar em contato?',
 redMsg:(m) => 'Olá,\nTomei a pílula vermelha, mas aceito ser contatado mais tarde.\nMeu e-mail: ' + m,
 hello:'Olá,',interest:'Tenho interesse em: ',bye:'Até breve!',
 waOpen:'O WhatsApp abre com sua mensagem. Se não abrir, copie:',copied:'Copiado.',selectCopy:'Selecione o texto para copiar.',mockAria:'Prévia redesenhada do app Foxerie',shotAlt:'Captura de tela de ',illus:'Ilustração',solarAlt:'Ilustração de uma usina solar'}
};

/* ---------- Version institutionnelle : textes qui remplacent ceux de T ---------- */
for (const [l, x] of Object.entries({fr:'Version pro', en:'Pro version', pt:'Versão pro'})) T[l].lookBtn = x;
const PRO = {
fr:{lookBtn:'Version Matrix',heroTitle:'Vos outils numériques, conçus et gérés par une seule équipe',ctaPill:'Estimer mon abonnement',choiceTitle:'Estimez votre abonnement mensuel',quizPrompt:'Trois questions, une estimation immédiate',svcTitle:'Nos services',
 qFor:(n) => 'Estimation pour ' + n + ' personne' + (n>1?'s':''),
 techLede:"Nous développons avec l'aide de l'IA, puis nous relisons, testons et mettons en ligne chaque livraison. Ce qui prenait des mois se fait en quelques jours. Nous nous appuyons sur les services que vous utilisez déjà.",
 why:[["Développement assisté par l'IA","L'IA accélère l'écriture du code. Nous gardons la main sur l'architecture, la sécurité et la qualité."],['Des services éprouvés','Emails, paiements, cartes, messagerie, stockage : nous relions entre eux les meilleurs services existants.'],...T.fr.why.slice(2)]},
en:{lookBtn:'Matrix version',heroTitle:'Your digital tools, built and run by one team',ctaPill:'Estimate my subscription',choiceTitle:'Estimate your monthly subscription',quizPrompt:'Three questions, an immediate estimate',svcTitle:'Our services',
 qFor:(n) => 'Estimate for ' + n + ' ' + (n>1?'people':'person'),
 techLede:'We develop with the help of AI, then review, test and ship every release ourselves. What used to take months takes days. We build on the services you already use.',
 why:[['AI-assisted development','AI speeds up the writing of code. We stay in charge of architecture, security and quality.'],['Proven services','Email, payments, maps, messaging, storage: we connect the best existing services to each other.'],...T.en.why.slice(2)]},
pt:{lookBtn:'Versão Matrix',heroTitle:'Suas ferramentas digitais, criadas e mantidas por uma única equipe',ctaPill:'Estimar minha assinatura',choiceTitle:'Estime sua assinatura mensal',quizPrompt:'Três perguntas, uma estimativa imediata',svcTitle:'Nossos serviços',
 qFor:(n) => 'Estimativa para ' + n + ' pessoa' + (n>1?'s':''),
 techLede:'Desenvolvemos com a ajuda da IA e depois revisamos, testamos e colocamos no ar cada entrega. O que levava meses leva dias. Trabalhamos com os serviços que você já usa.',
 why:[['Desenvolvimento assistido por IA','A IA acelera a escrita do código. Nós cuidamos da arquitetura, da segurança e da qualidade.'],['Serviços comprovados','E-mail, pagamentos, mapas, mensagens, armazenamento: conectamos entre si os melhores serviços existentes.'],...T.pt.why.slice(2)]}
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
  ['web',{fr:['Sites web','Vitrines, sites associatifs, boutiques, multilingues. Rapides, accessibles, faciles à mettre à jour.'],en:['Websites','Showcase sites, non-profit sites, shops, multilingual. Fast, accessible, easy to update.'],pt:['Sites','Sites institucionais, de associações, lojas, multilíngues. Rápidos, acessíveis, fáceis de atualizar.']}],
  ['app',{fr:['Applications','Caisse, réservations, espaces membres, RH, finance : des apps web qui marchent sur téléphone.'],en:['Apps','Point of sale, bookings, members areas, HR, finance: web apps that work on a phone.'],pt:['Aplicativos','Caixa, reservas, áreas de membros, RH, finanças: apps web que funcionam no celular.']}],
  ['ia',{fr:['IA',"Assistants, reconnaissance d'images, tri et résumé de documents, veille automatique branchée sur vos outils."],en:['AI','Assistants, image recognition, document sorting and summaries, automated monitoring wired into your tools.'],pt:['IA','Assistentes, reconhecimento de imagens, triagem e resumo de documentos, monitoramento automático ligado às suas ferramentas.']}],
  ['cloud',{fr:['Cloud','Bases de données, connexion Google, paiements, fonctions serveur, sauvegardes et hébergement.'],en:['Cloud','Databases, Google sign-in, payments, server functions, backups and hosting.'],pt:['Nuvem','Bancos de dados, login com Google, pagamentos, funções de servidor, backups e hospedagem.']}],
  ['tool',{fr:['Outils internes','Google Sheets, AppSheet, Power Apps, automatisations : vos tableurs deviennent de vrais outils.'],en:['Internal tools','Google Sheets, AppSheet, Power Apps, automation: your spreadsheets become real tools.'],pt:['Ferramentas internas','Google Sheets, AppSheet, Power Apps, automações: suas planilhas viram ferramentas de verdade.']}],
  ['mail',{fr:['Email et domaines','Nom de domaine, adresses pro, envoi automatique de factures, SMS, newsletters.'],en:['Email and domains','Domain names, business addresses, automatic invoice delivery, SMS, newsletters.'],pt:['E-mail e domínios','Nomes de domínio, endereços profissionais, envio automático de faturas, SMS, newsletters.']}]
];
const P = [
  {id:'surfrider',gal:['img/surfrider-eau.jpg','img/surfrider-shop.jpg','img/surfrider-game.jpg','img/surfrider-3.jpg'],links:[[{fr:"Qualité de l'eau",en:'Water quality',pt:'Qualidade da água'},'https://quentin-ravignan.github.io/surfrider/qualite-eau.html'],[{fr:'Boutique',en:'Shop',pt:'Loja'},'https://quentin-ravignan.github.io/surfrider/shop.html'],[{fr:'Jeu de surf',en:'Surf game',pt:'Jogo de surf'},'https://quentin-ravignan.github.io/surfrider/game.html']],name:'Surfrider Foundation Sénégal',cat:'site',img:'img/surfrider.jpg',url:'https://quentin-ravignan.github.io/surfrider/',tags:['Carte / Map','Wave','Google Sheets','AppSheet','WO · FR · EN'],
   fr:{desc:"Surfrider Sénégal avait un site figé et des données éparpillées dans des tableurs. Nous avons livré un site trilingue qui publie les analyses d'eau en direct, une boutique payée par Wave, et un espace membres qui pilote les finances et les projets de l'association.",kind:'Site associatif + espace membres',for:'Une association de protection du littoral à Dakar, ses bénévoles, ses partenaires et le grand public.',
     feat:["Carte en direct de la qualité de l'eau sur 6 plages de Dakar, avec l'historique des prélèvements",'Site en wolof, français et anglais','Boutique avec paiement Wave, commandes sur WhatsApp','Espace membres avec connexion Google : finances, tableau de bord et trésorerie, gestion des projets','Veille automatique des actualités et des financements, mise à jour chaque jour','Un jeu de surf en 3D pour sensibiliser']},
   en:{desc:"Surfrider Senegal had a static website and data scattered across spreadsheets. We shipped a trilingual site that publishes water analyses live, a shop paid with Wave, and a members area that runs the non-profit's finances and projects.",kind:'Non-profit website + members area',for:'A coastal protection non-profit in Dakar, its volunteers, its partners and the public.',
     feat:['Live map of water quality on 6 Dakar beaches, with sampling history','Website in Wolof, French and English','Shop with Wave mobile payment, orders via WhatsApp','Members area with Google sign-in: finances, dashboard and cash flow, project management','Automated news and funding monitoring, updated daily','A 3D surf game to raise awareness']},
   pt:{"kind":"Site de associação + área de membros","for":"Uma associação de proteção do litoral em Dakar, seus voluntários, parceiros e o público.","desc":"A Surfrider Senegal tinha um site estático e dados espalhados em planilhas. Entregamos um site em três idiomas que publica as análises de água ao vivo, uma loja paga com Wave e uma área de membros que gerencia as finanças e os projetos da associação.","feat":["Mapa ao vivo da qualidade da água em 6 praias de Dakar, com histórico das coletas","Site em uolofe, francês e inglês","Loja com pagamento Wave, pedidos pelo WhatsApp","Área de membros com login Google: finanças, painel e fluxo de caixa, gestão de projetos","Monitoramento automático de notícias e financiamentos, atualizado diariamente","Um jogo de surf em 3D para conscientizar"]}},
  {id:'ravignan',name:'Domaine de Ravignan',cat:'app',img:'img/ravignan.jpg',url:'https://app.armagnac-ravignan.com/',tags:['Supabase','SumUp','PWA','SMS'],
   fr:{desc:"Les ventes privées se faisaient sur carnet, avec des factures ressaisies le soir. L'application tient sur un téléphone : on vend, on encaisse par carte, la facture part toute seule et le stock se met à jour pour toute l'équipe.",kind:'Application de caisse et de gestion',for:"Une maison d'armagnac familiale : les vendeurs sur les ventes privées et les administrateurs du domaine.",
     feat:['Caisse et stock des ventes privées, sur téléphone','Factures numérotées envoyées automatiquement par email ou SMS','Paiement par carte avec SumUp, avoirs et remboursements','Fichier clients, prospection B2B et tableau de bord des ventes',"Remerciements et demandes d'avis envoyés une semaine après chaque vente",'Connexion Google ou email, droits par rôle'],
     priv:"Application privée : l'adresse mène à l'écran de connexion."},
   en:{desc:"Private sales used to run on paper, with invoices retyped in the evening. The app fits on a phone: you sell, take the card payment, the invoice goes out by itself and stock updates for the whole team.",kind:'Point of sale and management app',for:'A family-owned armagnac house: sellers at private sales and the estate administrators.',
     feat:['Point of sale and stock for private sales, on a phone','Numbered invoices sent automatically by email or SMS','Card payments with SumUp, credit notes and refunds','Customer file, B2B prospecting and sales dashboard','Thank-you and review requests sent one week after each sale','Google or email sign-in, role-based access'],
     priv:'Private app: the link opens the sign-in screen.'},
   pt:{"kind":"Aplicativo de caixa e gestão","for":"Uma casa familiar de armagnac: os vendedores nas vendas privadas e os administradores do domínio.","desc":"As vendas privadas eram feitas no papel, com faturas redigitadas à noite. O app cabe no celular: você vende, recebe no cartão, a fatura sai sozinha e o estoque se atualiza para toda a equipe.","feat":["Caixa e estoque das vendas privadas, no celular","Faturas numeradas enviadas automaticamente por e-mail ou SMS","Pagamento com cartão via SumUp, créditos e reembolsos","Cadastro de clientes, prospecção B2B e painel de vendas","Agradecimentos e pedidos de avaliação enviados uma semana após cada venda","Login com Google ou e-mail, permissões por função"],"priv":"App privado: o link abre a tela de login."}},
  {id:'goodpeople',gal:['img/goodpeople-2.jpg','img/goodpeople-3.jpg','img/goodpeople-4.jpg'],links:[[{fr:'La communauté',en:'The community',pt:'A comunidade'},'https://thegoodpeoplecommunity.com']],name:'The Good People',cat:'app',phone:true,img:'img/goodpeople.jpg',url:'',tags:['EN · PT · FR','Mobile','React'],
   fr:{desc:"The Good People réunit chaque mois une cinquantaine de personnes à Lisbonne autour d'une cause. L'application prolonge ces soirées : on choisit ce qui nous touche, et elle propose où aider, où acheter autrement et quoi faire dès aujourd'hui.",kind:'Application mobile citoyenne',for:'Une communauté engagée de Lisbonne et tous ceux qui veulent aider sans savoir par où commencer.',
     feat:['Des actions à faire selon ce que chacun peut donner : du temps, sa voix, un petit geste ou un don','Annuaire lisboète du vrac, des marchés et des épiceries bio, avec la source de chaque adresse',"Des fiches d'une minute : un fait sourcé, trois gestes possibles",'Un soleil qui gagne un rayon à chaque action accomplie','En anglais, portugais et français']},
   en:{desc:'Every month The Good People brings around fifty people together in Lisbon for one cause. The app keeps those evenings going: you pick what moves you, and it suggests where to help, where to shop better and what to do today.',kind:'Community action mobile app',for:'An engaged community in Lisbon, and anyone who wants to help but does not know where to start.',
     feat:['Actions matched to what each person can give: time, a voice, a small step or a donation','Lisbon directory of bulk shops, markets and organic groceries, with a source for every address','One-minute guides: one sourced fact, three possible steps','A sun that gains a ray with every action completed','In English, Portuguese and French']},
   pt:{desc:'Todo mês, The Good People reúne cerca de cinquenta pessoas em Lisboa em torno de uma causa. O app prolonga esses encontros: você escolhe o que o move, e ele sugere onde ajudar, onde comprar melhor e o que fazer hoje.',kind:'App móvel de ação cidadã',for:'Uma comunidade engajada de Lisboa e todos que querem ajudar sem saber por onde começar.',
     feat:['Ações conforme o que cada um pode dar: tempo, voz, um pequeno gesto ou uma doação','Guia de Lisboa com lojas a granel, mercados e mercearias orgânicas, com a fonte de cada endereço','Fichas de um minuto: um fato com fonte, três passos possíveis','Um sol que ganha um raio a cada ação realizada','Em inglês, português e francês']}},
  {id:'africaren',name:'Africa REN',cat:'app',img:'',art:'solar',url:'',tags:['AppSheet','Mobile'],
   fr:{desc:"Africa REN développe et exploite des centrales solaires en Afrique de l'Ouest. Pour l'une d'elles, nous avons créé une application AppSheet qui sert à suivre l'installation et à réaliser les contrôles.",kind:"Application de suivi d'une centrale solaire",for:"Les équipes chargées du suivi et des contrôles d'une centrale solaire en Afrique de l'Ouest.",
     feat:['Suivi de la centrale solaire','Contrôles saisis directement dans l\'application','Conçue avec AppSheet, utilisable sur téléphone']},
   en:{desc:'Africa REN develops and operates solar power plants in West Africa. For one of them, we built an AppSheet app used to monitor the site and carry out checks.',kind:'Solar plant monitoring app',for:'The teams in charge of monitoring and checking a solar power plant in West Africa.',
     feat:['Monitoring of the solar plant','Checks recorded directly in the app','Built with AppSheet, usable on a phone']},
   pt:{desc:'A Africa REN desenvolve e opera usinas solares na África Ocidental. Para uma delas, criamos um app AppSheet usado para acompanhar a instalação e realizar as verificações.',kind:'App de acompanhamento de usina solar',for:'As equipes responsáveis pelo acompanhamento e pelas verificações de uma usina solar na África Ocidental.',
     feat:['Acompanhamento da usina solar','Verificações registradas diretamente no app','Feito com AppSheet, utilizável no celular']}},
  {id:'alab',gal:['img/alab-2.jpg','img/alab-3.jpg','img/alab-4.jpg'],name:'Alab Partners',cat:'site',img:'img/alab.jpg',url:'https://quentin-ravignan.github.io/AlabPartners/',tags:['EN · FIL','Google Drive','Excel'],
   fr:{desc:"Un cabinet qui répond à des appels d'offres internationaux a besoin d'être crédible en ligne et organisé en interne. Le site présente l'équipe et les références ; l'espace privé réunit projets, finances et veille au même endroit.",kind:'Site de cabinet + espace privé',for:'Un cabinet de conseil en éducation aux Philippines, ses clients institutionnels et ses bailleurs.',
     feat:['Site vitrine bilingue anglais / filipino avec vidéo plein écran',"Espace privé avec connexion Google : projets, finances, appels d'offres, vivier de talents",'Import du classeur Excel des finances dans un Google Sheet partagé',"Veille quotidienne des appels d'offres éducation en Asie"]},
   en:{desc:"A consultancy bidding for international tenders needs to look credible online and stay organised internally. The website presents the team and track record; the private workspace brings projects, finances and tender monitoring together.",kind:'Consultancy website + private workspace',for:'An education consultancy in the Philippines, its institutional clients and donors.',
     feat:['Bilingual English / Filipino website with a full-screen video','Private workspace with Google sign-in: projects, finances, tenders, talent pool','Import of the finance Excel workbook into a shared Google Sheet','Daily monitoring of education tenders across Asia']},
   pt:{"kind":"Site de consultoria + área privada","for":"Uma consultoria em educação nas Filipinas, seus clientes institucionais e financiadores.","desc":"Uma consultoria que disputa licitações internacionais precisa ser confiável online e organizada internamente. O site apresenta a equipe e as referências; a área privada reúne projetos, finanças e monitoramento de licitações.","feat":["Site bilíngue inglês / filipino com vídeo em tela cheia","Área privada com login Google: projetos, finanças, licitações, banco de talentos","Importação da planilha Excel de finanças para um Google Sheet compartilhado","Monitoramento diário de licitações de educação na Ásia"]}},
  {id:'cocolove',gal:['img/cocolove-2.jpg','img/cocolove-3.jpg'],name:'Cocolove',cat:'site',img:'img/cocolove.jpg',url:'https://quentin-ravignan.github.io/Cocolove/',tags:['Illustration','Live weather','Map','EN · FIL'],
   fr:{desc:"Faire financer une plantation par des particuliers, à l'autre bout du monde. Le site rend chaque arbre attachant : on lui donne un nom, on suit sa croissance et la météo de la ferme jusqu'à la première récolte.",kind:'Site de parrainage',for:'Une ferme familiale de cocotiers nains à Mindanao et les parrains qui veulent la soutenir.',
     feat:["Adoption d'un cocotier avec trois formules, de 1 à 10 $ par mois",'Votre arbre en « tamagotchi » : nom, croissance, première récolte','Météo en direct de la ferme et caméra','Carte satellite de la parcelle','Site en anglais et en filipino']},
   en:{desc:"Getting individuals on the other side of the world to fund a plantation. The site makes each tree endearing: you name it, follow its growth and the farm's weather until the first harvest.",kind:'Sponsorship website',for:'A family farm of dwarf coconut trees in Mindanao and the sponsors who support it.',
     feat:['Adopt a coconut tree with three plans, from $1 to $10 a month','Your tree as a "tamagotchi": name, growth, first harvest','Live farm weather and camera','Satellite map of the plot','Website in English and Filipino']},
   pt:{"kind":"Site de apadrinhamento","for":"Uma fazenda familiar de coqueiros-anões em Mindanao e os padrinhos que querem apoiá-la.","desc":"Fazer pessoas do outro lado do mundo financiarem uma plantação. O site torna cada árvore cativante: você dá um nome, acompanha o crescimento e o clima da fazenda até a primeira colheita.","feat":["Adoção de um coqueiro com três planos, de 1 a 10 US$ por mês","Sua árvore como um \"tamagotchi\": nome, crescimento, primeira colheita","Clima ao vivo da fazenda e câmera","Mapa de satélite do terreno","Site em inglês e filipino"]}},
  {id:'roulettes',gal:['img/roulettes-cours.jpg','img/roulettes-shop.jpg','img/roulettes-spots.jpg'],links:[[{fr:'Les cours',en:'Classes',pt:'Aulas'},'https://roulettes.club/cours/'],[{fr:'Le shop',en:'Shop',pt:'Loja'},'https://roulettes.club/shop/'],[{fr:'Les spots',en:'Spots',pt:'Spots'},'https://roulettes.club/spots/'],[{fr:'Mini-jeu',en:'Mini-game',pt:'Minijogo'},'https://roulettes.club/street-game/']],name:'Roulettes Club',cat:'site',img:'img/roulettes.jpg',url:'https://roulettes.club/',tags:['Firebase','Animation','Games'],
   fr:{desc:"Un club qui grandit vite, avec des inscriptions, des autorisations parentales et des paiements à suivre. Le site public donne envie de rider, et l'espace adhérents remplace les formulaires papier et les relances par message.",kind:'Site de club + espace adhérents',for:'Un club de skate pour les filles à Paris 19e, les familles des riders et la coach.',
     feat:["Une rue illustrée qu'on explore : le club, les cours, le shop, les spots",'Inscriptions en ligne, fiche famille et personnes autorisées à récupérer les enfants','Charte du club en vidéo animée, signée en ligne','Espace adhérents : riders, paiements, tarifs, partenaires','Mini-jeux de skate et plan des spots']},
   en:{desc:"A fast-growing club with sign-ups, parental permissions and payments to track. The public site makes you want to ride, and the members area replaces paper forms and chasing by text message.",kind:'Club website + members area',for:"A girls' skateboarding club in Paris, the riders' families and the coach.",
     feat:['An illustrated street to explore: the club, classes, shop, spots','Online sign-up, family file and people allowed to pick children up','Club charter as an animated video, signed online','Members area: riders, payments, prices, partners','Skate mini-games and a map of spots']},
   pt:{"kind":"Site de clube + área de associados","for":"Um clube de skate para meninas em Paris, as famílias das riders e a treinadora.","desc":"Um clube que cresce rápido, com inscrições, autorizações dos pais e pagamentos para acompanhar. O site público dá vontade de andar de skate, e a área de associados substitui os formulários em papel e as cobranças por mensagem.","feat":["Uma rua ilustrada para explorar: o clube, as aulas, a loja, os spots","Inscrição online, ficha da família e pessoas autorizadas a buscar as crianças","Regulamento do clube em vídeo animado, assinado online","Área de associados: riders, pagamentos, preços, parceiros","Minijogos de skate e mapa dos spots"]}},
  {id:'foxerie',name:'Foxerie',cat:'app',img:'',url:'',tags:['Google Sheets','Apps Script'],
   fr:{desc:"Un tableur partagé devenu une vraie application de foyer : chacun voit ce qu'il a à faire, ce qui a été payé et où en est le chantier, depuis son téléphone.",kind:'Application de maison',for:"Un couple qui vient d'acheter une maison et partage le quotidien, le budget et les travaux.",
     feat:["Tâches à deux, chacun sa colonne et une pour l'artisan",'Budget commun et suivi des comptes',"Montage financier de l'achat, prêt et factures de travaux",'Suivi des heures de babysitting, déclarées depuis le téléphone'],priv:'Application privée : aperçu redessiné, sans les données du foyer.'},
   en:{desc:"A shared spreadsheet turned into a real household app: everyone sees what they have to do, what has been paid and how the renovation is going, from their phone.",kind:'Home app',for:'A couple who just bought a house and share daily chores, budget and renovation.',
     feat:['Shared chores, one column each and one for the contractor','Joint budget and account tracking','Purchase financing, mortgage and renovation invoices','Babysitting hours, logged from a phone'],priv:"Private app: redrawn preview, without the household's data."},
   pt:{"kind":"Aplicativo da casa","for":"Um casal que acabou de comprar uma casa e divide o dia a dia, o orçamento e a reforma.","desc":"Uma planilha compartilhada que virou um app de verdade para a casa: cada um vê o que tem para fazer, o que já foi pago e como anda a obra, pelo celular.","feat":["Tarefas a dois, uma coluna para cada um e uma para o empreiteiro","Orçamento comum e acompanhamento das contas","Financiamento da compra, empréstimo e notas da reforma","Horas de babá registradas pelo celular"],"priv":"App privado: prévia redesenhada, sem os dados da família."}},
  {id:'diamant',name:'Diamant',cat:'app',img:'img/diamant.jpg',phone:true,url:'https://quentin-ravignan.github.io/diamant/',tags:['Vision AI','Firebase','Map','Mobile'],
   fr:{desc:"Pour les chineurs de vinyles : photographier une pochette suffit à retrouver l'album, l'ajouter à sa collection et savoir où l'acheter près de chez soi.",kind:'Application mobile pour disquaires',for:'Les amateurs de vinyles qui chinent, et les disquaires de quartier.',
     feat:["Recherche d'albums dans tout le catalogue iTunes","Scan d'une pochette : la photo suffit à reconnaître l'album (IA de vision)",'Discothèque personnelle synchronisée sur votre compte','Carte des disquaires proches (OpenStreetMap)','Liens directs vers Discogs, Leboncoin et Fnac']},
   en:{desc:"For vinyl diggers: taking a photo of a sleeve is enough to find the album, add it to your collection and see where to buy it nearby.",kind:'Mobile app for record lovers',for:'Vinyl lovers who dig for records, and neighbourhood record shops.',
     feat:['Album search across the whole iTunes catalogue','Scan a sleeve: a photo is enough to recognise the album (vision AI)','Personal record collection synced to your account','Map of nearby record shops (OpenStreetMap)','Direct links to Discogs, Leboncoin and Fnac']},
   pt:{"kind":"App móvel para amantes de discos","for":"Os garimpeiros de vinil e as lojas de discos de bairro.","desc":"Para quem garimpa vinil: uma foto da capa basta para encontrar o álbum, adicioná-lo à coleção e saber onde comprar perto de você.","feat":["Busca de álbuns em todo o catálogo do iTunes","Escaneie uma capa: a foto basta para reconhecer o álbum (IA de visão)","Coleção pessoal sincronizada com sua conta","Mapa das lojas de discos próximas (OpenStreetMap)","Links diretos para Discogs, Leboncoin e Fnac"]}},
  {id:'sba',gal:['img/sba-menu.jpg'],name:'SBA vs Michel',cat:'jeu',img:'img/sba.jpg',url:'https://quentin-ravignan.github.io/SBA/',tags:['WebGL','Online multiplayer','Game'],
   fr:{desc:"Un jeu fait pour un groupe d'amis, jouable dans le navigateur sans rien installer, seul, à deux sur le même écran ou en ligne.",kind:'Jeu de combat en 3D',for:'La Surf & Beer Association : un jeu pour le groupe, ses soirées et ses blagues.',
     feat:['Combats en 3D dans le navigateur, avec les membres du club en personnages',"Solo contre l'ordinateur, duo sur le même écran ou duo en ligne",'Phase de surf, puis bagarre au bar','Coups spéciaux, voix, boutique de planches et plusieurs spots']},
   en:{desc:"A game made for a group of friends, playable in the browser with nothing to install, solo, two on one screen or online.",kind:'3D fighting game',for:'The Surf & Beer Association: a game for the crew, its parties and its jokes.',
     feat:['3D fights in the browser, with club members as characters','Solo against the computer, two players on one screen or online','A surf round, then a bar brawl','Special moves, voices, a board shop and several spots']},
   pt:{"kind":"Jogo de luta em 3D","for":"A Surf & Beer Association: um jogo para a turma, suas festas e suas piadas.","desc":"Um jogo feito para um grupo de amigos, jogável no navegador sem instalar nada, sozinho, a dois na mesma tela ou online.","feat":["Lutas em 3D no navegador, com os membros do clube como personagens","Solo contra o computador, dois jogadores na mesma tela ou online","Uma fase de surf, depois briga no bar","Golpes especiais, vozes, loja de pranchas e vários spots"]}}
];


/* Technologies : [nom, logo simpleicons (ou '' = monogramme, 'ms' = carrés Microsoft), lien, couleur du monogramme] */
const STACK = [
  [['Claude','claude','https://claude.ai'],['Anthropic','anthropic','https://www.anthropic.com'],['Gemini','googlegemini','https://gemini.google.com'],['Mistral AI','mistralai','https://mistral.ai'],['OpenAI','','https://openai.com','#10a37f'],['MCP','modelcontextprotocol','https://modelcontextprotocol.io']],
  [['Google','google','https://www.google.com'],['Gmail','gmail','https://mail.google.com'],['Google Drive','googledrive','https://drive.google.com'],['Google Sheets','googlesheets','https://sheets.google.com'],['Google Agenda','googlecalendar','https://calendar.google.com'],['Google Meet','googlemeet','https://meet.google.com'],['Microsoft 365','ms','https://www.microsoft.com/microsoft-365'],['Apple','apple','https://www.apple.com'],['Meta','meta','https://about.meta.com'],['Amazon','','https://www.amazon.fr','#ff9900'],['Notion','notion','https://www.notion.so']],
  [['WhatsApp','whatsapp','https://business.whatsapp.com'],['Telegram','telegram','https://telegram.org'],['Instagram','instagram','https://www.instagram.com'],['Facebook','facebook','https://www.facebook.com'],['LinkedIn','','https://www.linkedin.com','#0a66c2','in'],['Zoom','zoom','https://zoom.us'],['Brevo','brevo','https://www.brevo.com'],['Mailchimp','mailchimp','https://mailchimp.com'],['OVHcloud','ovh','https://www.ovhcloud.com']],
  [['Google Cloud','googlecloud','https://cloud.google.com'],['AWS','','https://aws.amazon.com','#ff9900'],['Microsoft Azure','ms','https://azure.microsoft.com'],['Cloudflare','cloudflare','https://www.cloudflare.com'],['Vercel','vercel','https://vercel.com'],['GitHub','github','https://github.com'],['Supabase','supabase','https://supabase.com'],['Firebase','firebase','https://firebase.google.com'],['PostgreSQL','postgresql','https://www.postgresql.org'],['Docker','docker','https://www.docker.com']],
  [['Stripe','stripe','https://stripe.com'],['PayPal','paypal','https://www.paypal.com'],['SumUp','sumup','https://www.sumup.com'],['Wave','','https://www.wave.com','#1dc4ff'],['Shopify','shopify','https://www.shopify.com']],
  [['Zapier','zapier','https://zapier.com'],['Make','make','https://www.make.com'],['n8n','n8n','https://n8n.io'],['Airtable','airtable','https://www.airtable.com'],['HubSpot','hubspot','https://www.hubspot.com'],['Calendly','calendly','https://calendly.com']],
  [['WordPress','wordpress','https://wordpress.com'],['Wix','wix','https://www.wix.com'],['Figma','figma','https://www.figma.com'],['Google Maps','googlemaps','https://maps.google.com'],['OpenStreetMap','openstreetmap','https://www.openstreetmap.org']]
];
const MS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#f25022" d="M2 2h9.5v9.5H2z"/><path fill="#7fba00" d="M12.5 2H22v9.5h-9.5z"/><path fill="#00a4ef" d="M2 12.5h9.5V22H2z"/><path fill="#ffb900" d="M12.5 12.5H22V22h-9.5z"/></svg>';
function renderStack(){
  $('why').innerHTML = t('why').map(([h,x]) => '<article><h3>' + esc(h) + '</h3><p>' + esc(x) + '</p></article>').join('');
  $('stack').innerHTML = STACK.map((g,i) => '<h3 class="stk-h">' + esc(t('stackCats')[i]) + '</h3><div class="stk">' + g.map(([n,slug,u,c,m]) =>
    '<a href="' + u + '" target="_blank" rel="noopener">' +
    (slug === 'ms' ? MS : slug ? '<img loading="lazy" src="https://cdn.simpleicons.org/' + slug + '" alt="" width="34" height="34">' : '<b class="mono" style="color:' + c + '">' + esc(m || n.toLowerCase()) + '</b>') +
    '<span>' + esc(n) + '</span></a>').join('') + '</div>').join('');
}

const $ = (id) => document.getElementById(id) || document.createElement('div');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch {} } };
const LANGS = ['fr','en','pt'];
const navL = (navigator.language || 'fr').toLowerCase().slice(0,2);
let lang = LANGS.includes(store.get('lang')) ? store.get('lang') : (LANGS.includes(navL) ? navL : 'en');
let brand = NAMES.includes(store.get('brand')) ? store.get('brand') : NAMES[0];
let pro = document.documentElement.dataset.look === 'pro';   // posé par look.js
const t = (k) => (pro && PRO[lang][k]) || T[lang][k];
const fill = (s) => s.replace(/\{B\}/g, '<span data-brand>' + esc(brand) + '</span>').replace(/\{b\}/g, esc(brand));
const eur = (n) => new Intl.NumberFormat({fr:'fr-FR',en:'en-IE',pt:'pt-BR'}[lang], {style:'currency',currency:'EUR',maximumFractionDigits:0}).format(Math.round(n));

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
else { let last = 0; const loop = (ts) => { if (ts - last > 33 && !document.hidden && !pro) { rain(); last = ts; } requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

/* ---------- Effets texte ---------- */
function scramble(el, text){
  clearInterval(el._t);
  if (reduce || pro) { el.textContent = text; return; }
  const chars = 'アカサタナ01<>/#*QFX'; let f = 0; const total = 22;
  el._t = setInterval(() => {
    f++;
    el.textContent = text.split('').map((c,i) => c === ' ' ? ' ' : (i < (f/total)*text.length ? c : chars[(Math.random()*chars.length)|0])).join('');
    if (f >= total) { clearInterval(el._t); el.textContent = text; }
  }, 35);
}
const heroTitle = () => scramble($('h1'), pro ? t('heroTitle') : brand);
let typeT;
function typeLine(){
  const el = $('type'), txt = t('type').replace(/\{b\}/g, brand);
  clearInterval(typeT);
  if (reduce || pro) { el.textContent = txt; return; }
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
  const whenVal = document.querySelector('#cli input:checked')?.dataset.i ?? '0';
  $('cli').innerHTML = t('cli').map((w,i) => '<label><input type="radio" name="cli" value="' + esc(w) + '" data-i="' + i + '"' + (String(i) === whenVal ? ' checked' : '') + '>' + esc(w) + '</label>').join('');
  const checked = new Set([...document.querySelectorAll('#needs input:checked')].map(i => i.value));
  const init = checked.size ? checked : picked;
  $('needs').innerHTML = NEEDS.map(n => '<label><input type="checkbox" value="' + n.id + '"' + (init.has(n.id) ? ' checked' : '') + '><span><b>' + esc(n[lang][0]) + '</b><small>' + esc(n[lang][1]) + '</small></span></label>').join('');
  const pk = new Set([...document.querySelectorAll('#pick input:checked')].map(i => i.dataset.k));
  $('pick').innerHTML = SERVICES.map(([k,d]) => '<label><input type="checkbox" data-k="' + k + '" value="' + esc(d[lang][0]) + '"' + (pk.has(k) ? ' checked' : '') + '>' + esc(d[lang][0]) + '</label>').join('');
  renderList(); renderTiles(); if (document.getElementById('stack')) renderStack(); typeLine(); if (typeof setTitle === 'function') setTitle();
  if (!$('blue').hidden) renderQuote();
}

/* ---------- Nom et langue ---------- */
const sel = $('brandSel');
sel.innerHTML = NAMES.map(n => '<option>' + esc(n) + '</option>').join('');
sel.value = brand;
sel.addEventListener('change', () => { burst = 30; brand = sel.value; store.set('brand', brand); applyText(); heroTitle(); });
document.querySelector('.lang').addEventListener('click', (e) => {
  const b = e.target.closest('[data-l]'); if (!b || b.dataset.l === lang) return;
  lang = b.dataset.l; store.set('lang', lang); burst = 20; applyText(); if (pro) heroTitle();
  document.querySelectorAll('[data-scr]').forEach(el => scramble(el, el.textContent));
});

/* ---------- Projets ---------- */
const CATS = ['tous','site','app','jeu'];
let cat = 'tous';
const mock = () => '<div class="mock" role="img" aria-label="' + esc(t('mockAria')) + '"><header>Foxerie</header><div class="cols">' + ({fr:['À faire','À deux','Travaux'],en:['To do','Together','Renovation'],pt:['A fazer','A dois','Obra']}[lang]).map((x,k) => '<div class="col"><b>' + x + '</b><i></i><i class="d"></i><i></i>' + (k===1?'<i></i><i class="d"></i>':'') + '</div>').join('') + '</div></div>';
/* Illustration (pas une capture) pour un projet dont nous n'avons pas d'image. */
const SOLAR = () => { const row = (y, w, h, n) => Array.from({length:n}, (_, i) => { const x = 320 + (i - (n-1)/2) * w * 1.12, s = h * .45; return '<path d="M' + (x - w/2 + s) + ' ' + y + 'h' + w + 'l' + -s + ' ' + h + 'h' + -w + 'z" fill="#1d4f9c" stroke="#cfe0f7" stroke-width="' + h/22 + '"/><path d="M' + (x + s) + ' ' + y + 'l' + -s + ' ' + h + 'M' + (x - w/2 + s/2) + ' ' + (y + h/2) + 'h' + w + '" stroke="#7fa6dc" stroke-width="' + h/40 + '"/>'; }).join('');
  return '<svg class="art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(t('solarAlt')) + '"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8fc3e8"/><stop offset="1" stop-color="#fbe3b5"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h640v190H0z"/><circle cx="500" cy="92" r="38" fill="#fff3cf"/><path d="M0 178q90-26 190-10t210-6 240 8v30H0z" fill="#c79a62"/><path d="M0 188h640v212H0z" fill="#d9ab6d"/>' + row(204,62,22,11) + row(242,92,34,8) + row(296,140,54,6) + '</svg>'; };
const visual = (p) => '<div class="vis"><div class="shot' + (p.phone?' phone':'') + '">' + (p.img ? '<img loading="lazy" src="' + p.img + '" alt="' + esc(t('shotAlt') + p.name) + '">' : p.art ? SOLAR() : mock()) + '</div>' + (p.art ? '<p class="priv" style="margin-top:8px">' + t('illus') + '</p>' : '') +
  (p.gal ? '<div class="thumbs' + (p.phone?' phone':'') + '">' + [p.img, ...p.gal].map((g,i) => '<button type="button" data-g="' + g + '" aria-pressed="' + (i===0) + '" aria-label="' + esc(t('shotAlt') + p.name + ' ' + (i+1)) + '"><img loading="lazy" src="' + g + '" alt=""></button>').join('') + '</div>' : '') + '</div>';
function renderList(){
  $('chips').innerHTML = CATS.map((k,i) => '<button class="chip" type="button" data-c="' + k + '" aria-pressed="' + (k===cat) + '">' + t('cats')[i] + '</button>').join('');
  $('list').innerHTML = P.filter(p => cat==='tous' || p.cat===cat).map(p => { const L = p[lang] || p.en;
    return '<article class="proj" id="pr-' + p.id + '">' + visual(p) + '<div>' +
    '<span class="kind">' + esc(L.kind) + '</span><h3>' + esc(p.name) + '</h3>' +
    (L.desc ? '<p class="desc">' + esc(L.desc) + '</p>' : '') +
    '<p class="for"><b>' + t('forWho') + '</b> ' + esc(L.for) + '</p>' +
    '<ul>' + L.feat.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' +
    '<div class="tags">' + p.tags.map(x => '<span>' + esc(x) + '</span>').join('') + '</div>' +
    '<div class="plinks">' + (p.url ? '<a class="btn main" href="' + p.url + '" target="_blank" rel="noopener">' + t('online') + '</a>' : '') +
    (p.links || []).map(([l,u]) => '<a class="btn" href="' + u + '" target="_blank" rel="noopener">' + esc(l[lang] || l.en) + ' ↗</a>').join('') + '</div>' +
    (L.priv ? '<p class="priv" style="margin-top:12px">' + esc(L.priv) + '</p>' : '') + '</div></article>'; }).join('');
}
$('chips').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c; renderList(); });
$('list').addEventListener('click', (e) => {
  const b = e.target.closest('[data-g]'); if (!b) return;
  const v = b.closest('.vis'); v.querySelector('.shot img').src = b.dataset.g;
  v.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b));
});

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

/* La version institutionnelle montre le devis directement ; la version Matrix garde le choix des pilules. */
function syncPanels(){
  blue.hidden = !pro && $('pillBlue').getAttribute('aria-pressed') !== 'true';
  red.hidden = pro || $('pillRed').getAttribute('aria-pressed') !== 'true';
}
syncPanels();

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
  const when = document.querySelector('#cli input:checked')?.value || t('cli')[0];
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
function setTitle(){ document.title = page === 'tech' ? t('techTitle') + ' · ' + brand : page === 'projets' ? t('navProj') + ' · ' + brand : page === 'contact' ? t('navContact') + ' · ' + brand : brand; }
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
  if (reduce || pro) { location.href = u.href; return; }
  try { sessionStorage.setItem('warp', '1'); } catch {}
  fillRain(); burst = 40; document.body.classList.add('warp');
  setTimeout(() => { location.href = u.href; }, 1000);
});
addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('warp'); });
let arrived = false; try { arrived = sessionStorage.getItem('warp') === '1'; sessionStorage.removeItem('warp'); } catch {}
if (arrived && !reduce && !pro) { fillRain(); burst = 25; document.body.classList.add('warp'); setTimeout(() => document.body.classList.remove('warp'), 250); }
$('look').addEventListener('click', () => {
  pro = !pro;
  document.documentElement.dataset.look = pro ? 'pro' : 'matrix'; store.set('look', pro ? 'pro' : 'matrix');
  // Un ?look= resté dans l'adresse annulerait ce choix au prochain chargement.
  const u = new URL(location.href); if (u.searchParams.has('look')) { u.searchParams.delete('look'); history.replaceState(null, '', u); }
  if (!pro) { fillRain(); burst = 30; }
  syncPanels(); applyText(); heroTitle();
  document.querySelectorAll('[data-scr]').forEach(el => scramble(el, el.textContent));
});
applyText();
setTitle(); onScroll();
document.querySelectorAll('[data-scr]').forEach(el => scramble(el, el.textContent));
if (location.hash.startsWith('#pr-')) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 80);

/* ---------- Bruits de terminal (synthétisés, aucun fichier audio) ---------- */
const sfx = (() => {
  let ctx = null, out = null, on = false;
  function make(){
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); out = ctx.createGain(); out.gain.value = .55; out.connect(ctx.destination);
    return ctx;
  }
  function noise(dur){
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ctx.createBufferSource(); n.buffer = b; return n;
  }
  function env(g, t, a, peak, dur){ g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur); }
  return {
    get on(){ return on; },
    async start(){
      if (!make()) return false;
      try { await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 300))]); } catch {}
      on = ctx.state === 'running';
      return on;
    },
    key(){ // un caractère : gazouillis électronique doux (glissement de fréquence rapide)
      if (!on) return; const t = ctx.currentTime, base = 1900 + Math.random() * 700;
      const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      o.type = 'triangle'; o.frequency.setValueAtTime(base * 1.35, t); o.frequency.exponentialRampToValueAtTime(base, t + .022);
      f.type = 'lowpass'; f.frequency.value = 4200;
      env(g, t, .002, .09, .045); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + .05);
      const n = noise(.012), g2 = ctx.createGain(), f2 = ctx.createBiquadFilter();
      f2.type = 'highpass'; f2.frequency.value = 6000; env(g2, t, .001, .03, .012);
      n.connect(f2).connect(g2).connect(out); n.start(t); n.stop(t + .015);
    },
    line(){},
    whoosh(){ // sortie : souffle numérique qui monte
      if (!on) return; const t = ctx.currentTime;
      const n = noise(1.1), f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(5000, t + 1);
      env(g, t, .25, .18, 1.1); n.connect(f).connect(g).connect(out); n.start(t); n.stop(t + 1.1);
    }
  };
})();

/* ---------- Intro sur écran noir ---------- */
const intro = $('intro');
let introDone = false;
function endIntro(){
  if (introDone) return; introDone = true;
  try { sessionStorage.setItem('intro', '1'); } catch {}
  document.body.classList.remove('intro');
  intro.classList.add('out'); burst = 45; sfx.whoosh();
  setTimeout(() => intro.remove(), 1300);
  heroTitle(); typeLine();
}
let seen = false; try { seen = sessionStorage.getItem('intro') === '1'; } catch {}
if (reduce || pro || seen || !document.getElementById('intro')) { intro.remove(); introDone = true; heroTitle(); if (!pro) try { sessionStorage.setItem('intro', '1'); } catch {} }
else {
  document.body.classList.add('intro');
  $('skip').textContent = t('skip');
  // Le navigateur ne joue un son qu'après un geste : on essaie, sinon bouton « Activer le son ».
  const snd = $('snd'); snd.textContent = '🔊 ' + t('sound');
  const soundOn = () => sfx.start().then((ok) => { snd.hidden = ok; return ok; });
  soundOn();
  snd.addEventListener('click', (e) => { e.stopPropagation(); soundOn(); });
  $('skip').addEventListener('click', (e) => { e.stopPropagation(); endIntro(); });
  intro.addEventListener('click', () => { if (!sfx.on) soundOn(); else endIntro(); });
  addEventListener('keydown', function k(){ removeEventListener('keydown', k); endIntro(); });
  clearInterval(typeT); $('type').textContent = '';
  const box = $('lines'), L = t('intro');
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  (async () => {
    await wait(900);
    for (const line of L) {
      if (introDone) return;
      const p = document.createElement('p'); p.className = 'cur'; box.appendChild(p);
      for (let i = 1; i <= line.length && !introDone; i++) { p.textContent = line.slice(0, i); if (line[i-1] !== ' ') sfx.key(); await wait(45 + Math.random()*55); }
      sfx.line();
      await wait(line === L[L.length-1] ? 1100 : 750);
      p.className = '';
    }
    endIntro();
  })();
}
}
