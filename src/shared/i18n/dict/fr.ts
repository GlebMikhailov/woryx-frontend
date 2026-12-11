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
    sub: "Les exécutions qui bloquaient à l'étape de connexion aboutissent d'elles-mêmes — et quand l'une échoue, vous rejouez la trace au lieu de deviner ce que la page a fait.",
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
      text: "Même moteur de rendu, même DOM que le vrai navigateur — il n'y a simplement rien à l'écran.",
    },
    otp: {
      title: "Passage des OTP et SMS",
      text: "Le code arrive dans le scénario en cours, la connexion aboutit donc sans que personne ne regarde.",
    },
    profiles: {
      title: "Profils d'empreinte portables",
      text: "Plateforme, fuseau horaire et canvas sont liés au profil, pas à la machine — déplacez-le sur un autre hôte, rien ne bouge.",
    },
    traces: {
      title: "Traces de session",
      text: "Chaque exécution écrit une trace JSONL : une session cassée se rejoue au lieu de faire débat.",
    },
    challenges: {
      title: "Gestion des défis anti-bot",
      text: "Les défis et interstitiels pris en charge sont reconnus et franchis — pas attendus avec un sleep et un espoir.",
    },
    proxies: {
      title: "Pools de proxies et rotation",
      text: "Sortie par session, la politique de rotation étant déclarée à côté du scénario qui en a besoin.",
    },
    concurrency: {
      title: "Sessions parallèles",
      text: "Un workflow, plusieurs navigateurs à la fois, avec un plafond de concurrence et de nouvelles tentatives en cas d'échec.",
    },
    api: {
      title: "SDK Python et API HTTP",
      text: "Les mêmes scénarios depuis Python, ou en HTTP simple là où aucun runtime Node n'est disponible.",
    },
  },
  roadmap: {
    eyebrow: "FEUILLE DE ROUTE",
    aria: "Feuille de route Woryx",
    titleTop: "Le plus dur est fait.",
    titleBottom: "Voici la suite.",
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
