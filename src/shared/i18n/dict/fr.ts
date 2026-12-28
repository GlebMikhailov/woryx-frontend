import type { Messages } from "./en";

export const fr: Messages = {
  meta: {
    title: "Woryx — Automatisation web pour agents IA et scripts",
    description:
      "Avec Woryx et TypeScript, vos agents IA peuvent remplir des formulaires et comparer des données entre applications sans accès aux API. Revoyez chaque session.",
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
    ticker: ["HEADLESS CHROME", "TYPESCRIPT", "RELECTURE DE SESSION"],
    titleTop: "Un navigateur pour votre agent IA.",
    titleBottom: "Chaque étape en clair.",
    sub: "Automatisez vos tâches dans les applications web, même sans accès à leurs API. Votre agent peut remplir des formulaires et comparer les données de plusieurs systèmes. Rejouez la session pour vérifier ses actions.",
    cta: "Voir l’exemple",
  },
  footer: {
    tagline: "Automatisation web pour agents IA et scripts",
  },
  status: {
    shipped: "Livré",
    building: "En cours",
    next: "À venir",
  },
  capabilities: {
    "headless-chrome": {
      title: "Chrome en conteneur",
      text: "Lancez Chrome sur un serveur avec le DOM habituel, sans configurer de bureau ni d’écran virtuel.",
    },
    otp: {
      title: "Codes à usage unique",
      text: "Woryx transmet le code au scénario en cours pour terminer la connexion sans saisie manuelle.",
    },
    profiles: {
      title: "Profils portables",
      text: "Passez de votre ordinateur au serveur en conservant les paramètres de plateforme, de fuseau horaire et de canvas du profil.",
    },
    traces: {
      title: "Relecture des sessions",
      text: "Votre agent a choisi le mauvais produit ? Rejouez la session pour voir la page au moment du clic. La trace JSONL horodate chaque événement.",
    },
    challenges: {
      title: "Vérifications du site",
      text: "Woryx repère les pages de vérification et les consigne dans la trace. Vous voyez quand le site a demandé un contrôle.",
    },
    proxies: {
      title: "Groupes de proxys et rotation",
      text: "Attribuez un groupe de proxys à chaque session et définissez les règles de rotation dans votre code.",
    },
    concurrency: {
      title: "Sessions parallèles",
      text: "Consultez plusieurs catalogues à la fois. Fixez le nombre de sessions simultanées et récupérez les résultats au fil de l’eau.",
    },
    api: {
      title: "SDK Python et API HTTP",
      text: "Lancez vos scénarios depuis Python ou envoyez des requêtes HTTP depuis votre service.",
    },
  },
  roadmap: {
    eyebrow: "FEUILLE DE ROUTE",
    aria: "Feuille de route Woryx",
    titleTop: "Les fonctions disponibles",
    titleBottom: "et les prochaines étapes",
  },
  pricing: {
    eyebrow: "TARIFS",
    aria: "Tarifs Woryx",
    titleTop: "Du premier script",
    titleBottom: "au déploiement en équipe",
    priceCustom: "Sur devis",
    plans: {
      free: {
        tagline: "Pour découvrir le SDK",
        features: [
          "1 clé",
          "Profil Chrome sans émulation",
          "Mises à jour automatiques",
        ],
      },
      pro: {
        tagline: "Pour les scénarios avec authentification",
        features: [
          "Toutes les fonctions de Free",
          "Connexion par code à usage unique (OTP)",
          "Émulation du navigateur Chrome",
        ],
      },
      enterprise: {
        tagline: "Pour les équipes aux besoins spécifiques",
        features: [
          "Toutes les fonctions de Pro",
          "Interlocuteur dédié au support",
        ],
        optionsLabel: "Options à discuter",
        options: [
          "Nombre de clés et limites d’utilisation",
          "Accompagnement pour intégrer le SDK",
          "Support prioritaire et délais de réponse (SLA)",
          "Développement de fonctionnalités sur mesure",
          "Conditions de licence",
        ],
      },
    },
  },
  request: {
    eyebrow: "DEMANDE DE DÉMO",
    titleTop: "Quelle tâche confier",
    titleBottom: "à votre agent ?",
    lede: "Décrivez une tâche. Pendant la démo, nous verrons comment votre agent se connecte, collecte les données et vous permet de vérifier ses actions.",
  },
  form: {
    email: "E-mail professionnel",
    emailPlaceholder: "you@company.com",
    company: "Entreprise",
    companyPlaceholder: "Où vous travaillez",
    task: "Que doit faire votre agent ou votre script ?",
    taskPlaceholder: "Se connecter au portail fournisseur et exporter les stocks par entrepôt en CSV.",
    consent: "J'accepte que Woryx me contacte au sujet de cette demande.",
    submit: "Demander une démo",
    doneTitle: "Merci — nous revenons vers vous au sujet de votre démo.",
    doneText:
      "En attendant, l'Example ci-dessus déroule le même parcours de bout en bout : connexion avec un code à usage unique, recherche dans le catalogue, export CSV.",
  },
};
