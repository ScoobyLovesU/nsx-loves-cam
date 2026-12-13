/* ==========================================================================
   📅  DATA.JS — Fichier de configuration du calendrier de l'Avent
   --------------------------------------------------------------------------
   👉 C'est le SEUL fichier à modifier pour personnaliser le calendrier.
      Aucune logique ici : uniquement des textes, des photos et des réglages.

   TYPES DE SURPRISES DISPONIBLES (champ `type`) :

   1. "message"  → { title, text, signature }
   2. "photo"    → { src, alt, caption, date }
                    (src = chemin local, ex: "assets/img/jour-03.jpg")
   3. "coupon"   → { title, offer, details, validity }
                    (title = "Bon pour" par défaut ; offer = le contenu du bon)
   4. "quiz"     → { question, choices: [a, b, c], answer, successMessage, reward }
                    (answer = index de la bonne réponse : 0, 1 ou 2)
                    (reward = n'importe quelle autre surprise : message, photo,
                     coupon ou indice, révélée après la bonne réponse)
   5. "indice"   → { label, title, clue, hint, note }
                    (hint = coup de pouce caché derrière un bouton, optionnel)
   6. "audio"    → { title, src, text, signature }
                    (src = fichier audio local, ex: "assets/audio/jour-16.mp3" ;
                     formats conseillés : .mp3 ou .m4a)

   CASE BONUS : une entrée avec day: 25 apparaît dans la grille le 25 décembre
   seulement (elle reste totalement invisible avant). Supprime-la si tu n'en
   veux pas.

   Champ optionnel pour toutes les surprises :
   - teaser : texte affiché sous la zone à gratter (sinon texte par défaut)

   Astuce : les textes longs utilisent des `backticks`. Chaque retour à la
   ligne est conservé tel quel à l'affichage : écris un paragraphe sur une
   seule ligne (il se coupera tout seul à l'écran), et ne reviens à la ligne
   que pour un vrai saut de ligne (poème, liste, nouveau paragraphe).
   ========================================================================== */

const CONFIG = {
  // 🧪 MODE DEBUG — pendant le développement uniquement.
  // true  → toutes les cases s'ouvrent + panneau « 🧪 Debug » (date simulée,
  //         réinitialisation, test du SMS) + raccourcis console (advent.help()).
  // ⚠ REPASSE À false AVANT DE LUI ENVOYER LE LIEN.
  // (Avec false, tu peux toujours ajouter ?debug=true à l'URL pour tester.)
  debug: false,

  // 🔑 CONNEXION ADMIN — petit bouton 🔑 en haut à droite de l'écran.
  // Avec le bon identifiant et le bon mot de passe, tu retrouves toutes les
  // fonctions du mode debug, sur cet appareil uniquement (jusqu'à « Se déconnecter »).
  // ⚠ Ce fichier est public : n'importe qui ouvrant le code source peut lire ces
  //   identifiants, et « admin / admin » se devine en deux secondes.
  //   Choisis-en d'autres si tu ne veux pas qu'elle puisse tout débloquer.
  // enabled: false → le bouton 🔑 disparaît complètement.
  admin: {
    enabled: true,
    username: "admin",
    password: "admin",
  },

  // Année du calendrier (les cases se débloquent du 1er au 24 décembre)
  year: 2026,

  // Titre affiché en haut de la page
  title: "Le Calendrier de l'Avent",
  name: "Camille", // ← remplace par son prénom (« de Léa », « d'Emma »… géré automatiquement)
  subtitle: "24 petites surprises, une par jour, rien que pour toi.",

  // Ton numéro pour réclamer les bons par SMS (format international)
  phoneNumber: "+33609369334",
  // {coupon} sera remplacé par le nom du bon
  smsTemplate: "Coucou mon chat 💌 Je réclame mon bon : « {coupon} » ! Tu es dispo quand ? 😘",

  // Pourcentage de la zone à gratter à effacer pour révéler la surprise (0.5 = 50 %)
  scratchThreshold: 0.5,

  // Clé de sauvegarde dans le navigateur (change-la pour tout remettre à zéro)
  storageKey: "nsx-advent-calendar-2026",

  // Messages taquins quand elle clique sur une case pas encore disponible
  // {n} = nombre de jours restants · {s} = « s » du pluriel · {jour} = numéro de la case
  teasingMessages: [
    "Pas de triche ! Reviens dans {n} jour{s} 😏",
    "Hé ho, petite curieuse ! Encore {n} jour{s} de patience 🙈",
    "Cette case dort encore… Réveil prévu dans {n} jour{s} 😴",
    "Bien essayé ! Mais le Père Noël surveille 🎅 (encore {n} jour{s})",
    "Patience, mon cœur… J-{n} avant cette surprise ❤️",
    "Accès refusé 🔒 Le lutin en chef dit : reviens dans {n} jour{s}.",
    "Tu croyais vraiment que ça allait marcher ? 😂 Rendez-vous le {jour} décembre !",
  ],

  // Messages quand elle se trompe au quiz
  quizWrongMessages: [
    "Raté ! Essaie encore 😘",
    "Hmm… tu es sûre de toi ? 🤨",
    "Non non non ! Réfléchis avec ton cœur ❤️",
    "Presque… ou alors pas du tout 😅",
  ],

  // Écran d'attente affiché par-dessus le calendrier (flouté) avant le 1er décembre
  waitingTitle: "Ton calendrier s'ouvre dans",
  waitingNote: "Rendez-vous le 1er décembre à minuit ✨",

  // Affiché dans la pastille du bas à partir du 24 décembre
  finalMessage: "Joyeux Noël mon amour ❤️",

  // Pied de page
  footer: "Fait avec beaucoup d'amour, rien que pour toi",

  /* ------------------------------------------------------------------------
     🔔 SONS ET MUSIQUE
     ------------------------------------------------------------------------ */
  sounds: {
    effects: true, // bruitages (grattage, carillon…) activés par défaut
    // Musique de fond : laisse "" pour la boîte à musique intégrée (« Douce nuit »),
    // ou mets le chemin d'un fichier, ex: "assets/audio/musique.mp3"
    musicSrc: "",
    musicVolume: 0.35, // de 0 à 1
  },

  /* ------------------------------------------------------------------------
     📲 ÊTRE PRÉVENU QUAND ELLE OUVRE UNE CASE (via l'appli gratuite ntfy)
     1. Installe l'appli « ntfy » sur ton téléphone (iOS / Android)
     2. Abonne-toi au sujet (topic) ci-dessous, sur le serveur ntfy.sh
     ⚠ Choisis un nom long et difficile à deviner : n'importe qui connaissant
       ce nom pourrait lire les notifications.
     ------------------------------------------------------------------------ */
  notify: {
    enabled: true,
    server: "https://ntfy.sh",
    topic: "nsx-advent-calendar-zdfghb-8787",
    caseOpened: true, // quand elle ouvre (gratte) une case
    couponUsed: true, // quand elle utilise un bon
    albumOpened: true, // quand elle ouvre l'album pour la 1re fois
  },

  /* ------------------------------------------------------------------------
     📧 MAIL DE RAPPEL DU SOIR (envoyé par GitHub Actions, ~20h30, du 1er au 25)
     Les identifiants et son adresse mail ne sont PAS ici : ils sont rangés
     dans les « Secrets » du dépôt GitHub (voir .github/workflows/rappel-quotidien.yml).

     Variables utilisables : {jour} = numéro de la case · {indice} = type de
     surprise (« une petite lettre », « un bon cadeau »…) · {prenom} = son prénom
     ------------------------------------------------------------------------ */
  reminder: {
    enabled: true, // false = plus aucun mail
    siteUrl: "https://scoobylovesu.github.io/nsx-loves-cam/", // ← l'adresse de ton GitHub Pages
    fromName: "Ton calendrier de l'Avent", // nom affiché comme expéditeur
    subject: "🎁 Case n°{jour} : tu l'as ouverte ?",
    subjectBonus: "✨ Une case bonus t'attend…", // objet du mail du 25
    // Message par défaut (pour les soirs sans message personnalisé)
    message: "Petit rappel du soir : la case du {jour} décembre t'attend… Si ce n'est pas déjà fait, c'est le moment de gratter ✨\n\nIndice : ce soir, c'est {indice} 😉",
    // Messages personnalisés pour certains soirs (facultatif)
    messages: {
      1: "C'est le grand jour {prenom} ! La toute première case de ton calendrier est ouverte depuis ce matin… Tu as déjà gratté ? ✨",
      6: "Saint-Nicolas est passé… et il a laissé un indice dans ta case du jour 🧦 Une petite chasse au trésor t'attend !",
      24: "Dernière case, dernière chasse au trésor 🎄 Ouvre-la vite : ton vrai cadeau t'attend quelque part dans la maison…",
      25: "Joyeux Noël {prenom} 🎄 Psst… une case bonus est apparue sur ton calendrier aujourd'hui. Tu l'as vue ?",
    },
    buttonLabel: "Ouvrir mon calendrier",
    signature: "Noan",
  },
};

/* --------------------------------------------------------------------------
   ORDRE D'AFFICHAGE DES CASES DANS LA GRILLE
   Mélangé « comme un vrai calendrier », mais fixe. Chaque numéro de 1 à 24
   doit apparaître une seule fois (sinon le script complète automatiquement).
   -------------------------------------------------------------------------- */
const GRID_ORDER = [
  7, 18, 3, 22, 11, 1,
  15, 9, 24, 5, 13, 20,
  2, 17, 10, 23, 6, 14,
  19, 4, 12, 21, 8, 16,
];

/* --------------------------------------------------------------------------
   LES 24 SURPRISES
   -------------------------------------------------------------------------- */
const SURPRISES = [
  {
    day: 1,
    type: "message",
    title: "Bienvenue dans ton calendrier ✨",
    text: `Mon amour,

      Pendant 24 jours, chaque matin, une petite case t'attend ici. Des souvenirs, des surprises, des bons à utiliser sans modération… et peut-être quelques vrais cadeaux cachés pas très loin.

      J'ai préparé tout ça en pensant à toi, à nous, et à tous ces moments qui font que je t'aime un peu plus chaque jour.

      Prête ? Alors c'est parti.`,
    signature: "Noan",
  },
  {
    day: 2,
    type: "coupon",
    title: "Bon pour",
    offer: "Un petit-déjeuner au lit",
    details: "Croissants tout chauds, jus d'orange, thé...",
    validity: "Valable un week-end au choix · jusqu'au 31 janvier 2027",
  },
  {
    day: 3,
    type: "photo",
    src: "assets/img/jour-03.jpg",
    alt: "Notre première photo ensemble",
    caption: "Notre toute première photo ensemble",
    date: "Septembre 2025",
  },
  {
    day: 4,
    type: "quiz",
    question: "Où a eu lieu notre tout premier rendez-vous ?",
    choices: [
      "A l'ESG",
      "Sur les quais, au bord de l'eau",
      "Au rose bonbon",
    ],
    answer: 2,
    successMessage: "Bonne réponse !",
    reward: {
      type: "message",
      title: "Ce soir-là…",
      text: `De base c'était juste une balade, et ca "ne devait pas être un date"`,
      signature: "Noan",
    },
  },
  {
    day: 5,
    type: "coupon",
    title: "Bon pour",
    offer: "Un massage de 30 minutes",
    details: "Crême, bougies, playlist douce.",
    validity: "Valable n'importe quel soir de la semaine",
  },
  {
    day: 6,
    type: "indice",
    label: "Chasse au trésor · Spécial Saint-Nicolas",
    title: "Le petit cadeau de Saint-Nicolas",
    clue: `Je garde tes pieds au chaud l'hiver,
      je vis rangée par paires dans un tiroir…
      Mais l'une d'entre nous cache aujourd'hui
      quelque chose qui n'est pas en laine.`,
    hint: "Va voir dans le tiroir à chaussettes 🧦",
    note: "Quand tu l'as trouvé, envoie-moi une photo !",
  },
  {
    day: 7,
    type: "photo",
    src: "assets/img/jour-07.jpg",
    alt: "Notre amour pour la nourriture",
    caption: "Notre premier fast-food (on en a un peu abusé)",
    date: "Octobre 2025",
  },
  {
    day: 8,
    type: "message",
    title: "8 choses que j'aime chez toi",
    text: `1. Ta petite incitation à rire lorsque je ne rigole pas directement.
      2. Le talent que tu as à faire semblant de m'écouter quand tu fais deux choses à la fois.
      3. Ton petit quart d'heure de folie tous les soirs (ou presque).
      4. Tes emojis en caractères, genre ;) ou :) ou <3.
      5. Ta manière de me réveiller en douceur le matin (à grand coup de lumière en pleine tête).
      6. Ton amour et ta proximité avec tes proches.
      7. Tes câlins qui réparent les mauvaises journées.
      8. Le simple fait que tu sois toi, et que tu sois dans ma vie.`,
    signature: "Et la liste continue…",
  },
  {
    day: 9,
    type: "coupon",
    title: "Bon pour",
    offer: "Une soirée film de ton choix",
    details: "Même une romance (dur mais okay). Sans soupirer. Promis. Pop-corn compris.",
    validity: "Valable tout l'hiver",
  },
  {
    day: 10,
    type: "quiz",
    question: "Quel est mon plat préféré quand c'est toi qui cuisines ?",
    choices: [
      "Tes Woks",
      "Ton camembert au four",
      "Ta tarte aux poireaux",
    ],
    answer: 1,
    successMessage: "Exactement ! Et pour te remercier de tous ces bons petits plats…",
    reward: {
      type: "coupon",
      title: "Bon pour",
      offer: "Un dîner au restaurant de ton choix",
      details: "Tu choisis l'endroit, je m'occupe de réserver",
      validity: "Valable jusqu'au 14 février 2027",
    },
  },
  {
    day: 11,
    type: "photo",
    src: "assets/img/jour-11.jpg",
    alt: "Toi avec ton meilleur flow",
    caption: "Toi avec ton meilleur flow",
    date: "Août 2026",
  },
  {
    day: 12,
    type: "indice",
    label: "Chasse au trésor",
    title: "Là où les histoires dorment",
    clue: `Entre deux romans que tu adores,
      glissé là où tu ne cherches jamais…
      un secret de papier attend
      que tu tournes la bonne page.`,
    hint: "Regarde là où se trouve la culture",
  },
  {
    day: 13,
    type: "message",
    title: "Tu te souviens de notre premier message ?",
    text: `Je n'avais jamais DM une fille avant toi je crois, et je ne savais pas trop comment m'y prendre.
      
      Un "t'es la vraie ?", ca me semblait être le bon équilibre entre humour et naturel.

      J'avoue ça fait un peu brut (surtout que tu as mit un petit temps avant de répondre et j'ai eu peur de prendre un vu), mais c'est un message que je ne regrette ABSOLUMENT PAS (je t'aime)`,
    signature: "Noan",
  },
  {
    day: 14,
    type: "coupon",
    title: "Bon pour",
    offer: "Un joker « Tu as raison »",
    details: "À dégainer pendant n'importe quel débat : je capitule immédiatement et je te donne raison. Sans discuter.",
    validity: "Usage unique (abuse pas non plus)",
  },
  {
    day: 15,
    type: "quiz",
    question: "Quelle chanson est devenue « notre » chanson ?",
    choices: [
      "Innerbloom",
      "Perfect",
      "Only You",
    ],
    answer: 0,
    successMessage: "Oui ! (même si Only You, je la retient aussi pour la symbolique et les souvenirs)",
    reward: {
      type: "photo",
      src: "assets/img/jour-15.jpg",
      alt: "Ta course légendaire",
      caption: "La première photo que j'ai de toi dans ma galerie (tu m'avais fait galérer pour que je trouve ta date de naissance)",
      date: "Septembre 2025",
    },
  },
  {
    day: 16,
    type: "audio",
    title: "Un message rien que pour tes oreilles",
    src: "assets/audio/jour-16.mp3",
    text: "Mets tes écouteurs, installe-toi confortablement… et appuie sur lecture 🎧",
    signature: "Noan",
  },
  {
    day: 17,
    type: "message",
    title: "Un petit poème (fait maison)",
    text: `Il y a ton rire le matin,
      qui fait fondre le givre aux fenêtres,
      il y a ta main dans ma main
      quand le monde se fait trop bête.

      Il y a nos dimanches sans fin,
      nos plaids, nos films, nos tasses de thé…
      Et moi qui compte, chaque matin,
      la chance de t'avoir trouvée.`,
    signature: "Ton poète du dimanche",
  },
  {
    day: 18,
    type: "indice",
    label: "Chasse au trésor · Étape 2/2",
    title: "Froid comme l'hiver",
    clue: `Je suis toujours glacé mais j'ai le cœur tendre,
      tu m'ouvres souvent sans rien attendre…
      Aujourd'hui, entre le beurre et la confiture,
      une douceur t'attend, c'est sûr.`,
    hint: "Ouvre le frigo, étagère du milieu 🧊",
  },
  {
    day: 19,
    type: "coupon",
    title: "Bon pour",
    offer: "Une journée sans tâches ménagères",
    details: "Vaisselle, lessive, courses, aspirateur : je m'occupe de tout. Toi, tu te reposes.",
    validity: "Valable un jour au choix · prévenir 24 h à l'avance",
  },
  {
    day: 20,
    type: "quiz",
    question: "Quel surnom je t'ai donné en tout premier ?",
    choices: [
      "Ma puce",
      "Mon cœur",
      "Princesse",
    ],
    answer: 0,
    successMessage: "Bien joué ! Tu sais pourquoi ? 👇",
    reward: {
      type: "message",
      title: "Pourquoi « ma puce » ?",
      text: `Parce que le jour où je l'ai dit pour la première fois, tu sautillais partout en attendant le début du concert.

        C'est sorti tout seul, tu as rougi… et c'est resté.`,
      signature: "Noan",
    },
  },
  {
    day: 21,
    type: "photo",
    src: "assets/img/jour-21.jpg",
    alt: "Notre premier Noël ensemble",
    caption: "Notre premier Noël ensemble",
    date: "Décembre 2023",
  },
  {
    day: 22,
    type: "coupon",
    title: "Bon pour",
    offer: "Une escapade en amoureux",
    details: "Un week-end surprise : destination secrète, tu prépares juste ta valise, je m'occupe de tout le reste.",
    validity: "À planifier ensemble en 2027",
  },
  {
    day: 23,
    type: "message",
    title: "La veille de la veille",
    text: `Plus qu'une case après celle-ci…

      Merci d'avoir joué le jeu chaque matin. Merci pour cette année, pour ta patience, pour tes fous rires, pour tous ces petits riens qui font un grand tout.

      Demain, une dernière chasse au trésor t'attend. Garde des forces 😉`,
    signature: "Ton chéri, qui t'aime",
  },
  {
    day: 24,
    type: "indice",
    label: "Chasse au trésor · Étape finale 🎄",
    title: "Ton vrai cadeau de Noël",
    clue: `Tu as suivi les indices, ouvert toutes les cases…
      Il ne te reste qu'un dernier pas.
      Là où brillent les guirlandes
      et où l'on se retrouvera demain matin,
      cherche le paquet qui porte ton prénom.`,
    hint: "Sous le sapin, tout au fond, derrière les autres paquets 🎁",
    note: "Joyeux Noël mon amour. Je t'aime.",
  },

  /* ---------- 🌟 CASE BONUS : apparaît uniquement le 25 décembre ---------- */
  {
    day: 25,
    type: "message",
    teaser: "Une case bonus, rien que pour toi",
    title: "Joyeux Noël ❤️",
    text: `Tu pensais que c'était fini ? Pas tout à fait.

      Merci d'avoir ouvert chaque case, d'avoir gratté, cherché, deviné… Ce calendrier, c'était ma façon de te dire, un peu chaque jour, à quel point je t'aime.

      Ton album de l'Avent t'attend en haut de la page : toutes nos photos et tous mes mots, réunis au même endroit.

      Joyeux Noël, mon amour.`,
    signature: "Noan",
  },
];
