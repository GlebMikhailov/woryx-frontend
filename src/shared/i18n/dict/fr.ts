import type { Messages } from "./en";

export const fr: Messages = {
  meta: {
    title: "Woryx — l'automatisation de navigateur qui va jusqu'au bout",
    description:
      "Un Chrome headless piloté depuis le code : les codes à usage unique arrivent dans le scénario en cours, les profils d'empreinte survivent à un changement d'hôte et chaque session laisse une trace rejouable.",
  },
  header: {
    navLabel: "Site",
    docs: "Docs",
    pricing: "Tarifs",
    community: "Communauté",
    login: "Se connecter",
    language: "Langue",
  },
  hero: {
    ticker: ["CHROME SANS FENÊTRE", "PASSAGE OTP", "TRACES DE SESSION"],
    titleTop: "L'automatisation de navigateur",
    titleBottom: "qui va jusqu'au bout.",
    sub: "Antidétection par défaut : la protection anti-bot n'est plus un problème.",
    cta: "Demander une démo",
  },
  footer: {
    tagline: "Chrome headless, piloté depuis le code",
  },
  status: {
    shipped: "Livré",
    building: "En cours",
    next: "À venir",
  },
  capabilities: {
    "headless-chrome": {
      title: "Chrome sans la fenêtre",
      text: "Même moteur de rendu, même DOM que le vrai navigateur — il n'y a simplement rien à l'écran. Pas de serveur d'affichage, pas de framebuffer virtuel, pas de session de bureau à maintenir en vie entre les exécutions. Un scénario tient sur le conteneur le moins cher que vous puissiez louer, et le livrer se réduit à démarrer un processus au lieu d'une machine avec un écran vissé dessus.",
    },
    otp: {
      title: "Passage des OTP et SMS",
      text: "Le code arrive dans le scénario en cours, la connexion aboutit donc sans que personne ne regarde. Rien n'interroge une boîte mail à côté, rien n'attend qu'une personne lise six chiffres sur un téléphone : la session demande le code, l'obtient et passe à la page suivante.",
    },
    profiles: {
      title: "Profils d'empreinte portables",
      text: "Plateforme, fuseau horaire et canvas sont liés au profil, pas à la machine — déplacez-le sur un autre hôte, rien ne bouge. La même identité conserve son historique d'un portable, d'un runner CI et d'un serveur loué, de sorte qu'une exécution replanifiée n'arrive pas en ressemblant à un appareil que personne n'a jamais vu.",
    },
    traces: {
      title: "Traces de session",
      text: "Chaque exécution écrit une trace JSONL : une session cassée se rejoue au lieu de faire débat. Une ligne par événement, chacune avec son propre horodatage : ce qui a été lu, ce qui a été cliqué, à quoi ressemblait la page à ce moment-là. Joignez le fichier à un ticket et l'échec est reproductible sans enregistrement d'écran.",
    },
    challenges: {
      title: "Gestion des défis anti-bot",
      text: "Les défis et interstitiels pris en charge sont reconnus et franchis — pas attendus avec un sleep et un espoir. Le scénario n'embranche jamais sur l'apparition d'un défi ; l'exécution continue simplement de l'autre côté, et la trace note lequel elle a passé.",
    },
    proxies: {
      title: "Pools de proxies et rotation",
      text: "Sortie par session, la politique de rotation étant déclarée à côté du scénario qui en a besoin. Un pool est nommé une fois et réutilisé partout, de sorte qu'une centaine de sessions ne sortent pas par accident via une seule adresse — et un proxy grillé quitte la rotation sans redéploiement.",
    },
    concurrency: {
      title: "Sessions parallèles",
      text: "Un workflow, plusieurs navigateurs à la fois, avec un plafond de concurrence et de nouvelles tentatives en cas d'échec. Le plafond est un nombre dans l'exécution, pas une file que quelqu'un exploite : déployez le même scénario sur autant de sessions que vous pouvez vous le permettre et récupérez les résultats à mesure qu'ils arrivent.",
    },
    api: {
      title: "SDK Python et API HTTP",
      text: "Les mêmes scénarios depuis Python, ou en HTTP simple là où aucun runtime Node n'est disponible. Un seul comportement, trois portes d'entrée — le SDK TypeScript, un client Python, et une requête que vous pouvez envoyer depuis un shell — de sorte que le scénario reste la partie que vous écrivez une fois.",
    },
  },
  roadmap: {
    eyebrow: "FEUILLE DE ROUTE",
    aria: "Feuille de route Woryx",
    titleTop: "Le plus dur est fait.",
    titleBottom: "Voici la suite.",
    tabDescription: "Description",
    tabCode: "Code",
    sketch: "API proposée — la forme peut encore changer.",
  },
  pricing: {
    eyebrow: "TARIFS",
    aria: "Tarifs Woryx",
    titleTop: "Trois formules.",
    titleBottom: "Les chiffres plus tard.",
    lede: "Prix et limites ne sont pas encore publiés. Une ligne sans étiquette est disponible aujourd'hui ;  « En cours » et  « À venir » ont le sens qu'ils ont dans la feuille de route ci-dessus.",
    priceTba: "Prix non publié",
    plans: {
      free: { tagline: "Tout ce qui est livré aujourd'hui." },
      pro: {
        tagline: "Gestion anti-bot et votre propre sortie, en plus de Free.",
        inherits: "Tout ce qu'inclut Free, plus",
      },
      scale: {
        tagline: "Plusieurs navigateurs à la fois, pilotés depuis tout runtime.",
        inherits: "Tout ce qu'inclut Pro, plus",
      },
    },
  },
  request: {
    eyebrow: "DEMANDE DE DÉMO",
    titleTop: "Apportez votre scénario.",
    titleBottom: "Nous le déroulerons de bout en bout.",
    lede: "Dites-nous ce que vous automatisez et nous le parcourrons avec vous — connexion, catalogue, export, et les parties qui cassent d'habitude.",
  },
  form: {
    email: "E-mail professionnel",
    emailPlaceholder: "you@company.com",
    company: "Entreprise",
    companyPlaceholder: "Où vous travaillez",
    task: "Que voulez-vous automatiser ?",
    taskPlaceholder: "Parcours de connexion, exports de catalogue, suivi des prix…",
    consent: "J'accepte que Woryx me contacte au sujet de cette demande.",
    submit: "Demander une démo",
    doneTitle: "Merci — nous revenons vers vous au sujet de votre démo.",
    doneText:
      "En attendant, l'Example ci-dessus déroule le même parcours de bout en bout : connexion avec un code à usage unique, recherche dans le catalogue, export CSV.",
  },
};
