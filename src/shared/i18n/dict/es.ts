import type { Messages } from "./en";

export const es: Messages = {
  meta: {
    title: "Woryx — Automatización de navegadores que completa el trabajo",
    description:
      "Un Chrome headless controlado desde código: los códigos de un solo uso llegan al escenario en ejecución, los perfiles de huella digital sobreviven al traslado a otro host y cada sesión deja una traza reproducible.",
  },
  header: {
    navLabel: "Sitio",
    docs: "Docs",
    pricing: "Precios",
    community: "Comunidad",
    login: "Iniciar sesión",
    language: "Idioma",
  },
  hero: {
    ticker: ["CHROME HEADLESS", "OTP INTEGRADO", "TRAZAS DE SESIÓN"],
    titleTop: "Automatización de navegadores",
    titleBottom: "que completa el trabajo.",
    sub: "Las ejecuciones que antes se atascaban en el paso de inicio de sesión se completan solas — y cuando una falla, se reproduce la traza en lugar de adivinar qué hizo la página.",
    cta: "Solicitar una demo",
  },
  footer: {
    tagline: "Chrome headless, controlado desde código",
  },
  status: {
    shipped: "Disponible",
    building: "En desarrollo",
    next: "Siguiente",
  },
  capabilities: {
    "headless-chrome": {
      title: "Chrome sin la ventana",
      text: "Mismo pipeline de renderizado, mismo DOM que el navegador real — simplemente no hay nada en pantalla.",
    },
    otp: {
      title: "Recepción de OTP y SMS",
      text: "El código llega al escenario en ejecución, así que el inicio de sesión se completa sin que nadie mire.",
    },
    profiles: {
      title: "Perfiles de huella digital portables",
      text: "Plataforma, zona horaria y canvas se fijan al perfil, no a la máquina — muévelo a otro host y nada cambia.",
    },
    traces: {
      title: "Trazas de sesión",
      text: "Cada ejecución escribe una traza JSONL, así que una sesión rota se reproduce en lugar de discutirse.",
    },
    challenges: {
      title: "Gestión de desafíos anti-bot",
      text: "Los desafíos gestionados y los intersticiales se reconocen y se superan — no se esperan con un sleep y una esperanza.",
    },
    proxies: {
      title: "Pools de proxies y rotación",
      text: "Egreso por sesión, con la política de rotación declarada junto al escenario que la necesita.",
    },
    concurrency: {
      title: "Sesiones paralelas",
      text: "Un flujo de trabajo, muchos navegadores a la vez, con un límite de concurrencia y reintentos que gestionan los fallos.",
    },
    api: {
      title: "SDK de Python y API HTTP",
      text: "Los mismos escenarios desde Python, o por HTTP plano donde no sobra un runtime de Node.",
    },
  },
  roadmap: {
    eyebrow: "HOJA DE RUTA",
    aria: "Hoja de ruta de Woryx",
    titleTop: "Lo difícil ya está hecho.",
    titleBottom: "Esto es lo que sigue.",
  },
  pricing: {
    eyebrow: "PRECIOS",
    aria: "Precios de Woryx",
    titleTop: "Tres niveles.",
    titleBottom: "Los números llegan después.",
    lede: "Los precios y los límites aún no están publicados. Una fila sin etiqueta está activa hoy; «En desarrollo» y «Siguiente» significan lo mismo que en la hoja de ruta de arriba.",
    priceTba: "Precio por definir",
    plans: {
      free: { tagline: "Todo lo disponible hoy." },
      pro: {
        tagline: "Gestión anti-bot y egreso propio, además de Free.",
        inherits: "Todo lo de Free, más",
      },
      scale: {
        tagline: "Muchos navegadores a la vez, controlados desde cualquier runtime.",
        inherits: "Todo lo de Pro, más",
      },
    },
  },
  request: {
    eyebrow: "SOLICITAR UNA DEMO",
    titleTop: "Trae tu propio escenario.",
    titleBottom: "Lo ejecutamos de principio a fin.",
    lede: "Cuéntanos qué automatizas y lo recorremos contigo — inicio de sesión, catálogo, exportación y las partes que suelen romperse.",
  },
  form: {
    email: "Correo de trabajo",
    emailPlaceholder: "you@company.com",
    company: "Empresa",
    companyPlaceholder: "Dónde trabajas",
    task: "¿Qué quieres automatizar?",
    taskPlaceholder: "Flujos de acceso, exportaciones de catálogo, seguimiento de precios…",
    consent: "Acepto que Woryx me contacte sobre esta solicitud.",
    submit: "Solicitar una demo",
    doneTitle: "Gracias — te contactaremos sobre tu demo.",
    doneText:
      "Mientras tanto, el Example de arriba recorre el mismo flujo de principio a fin: inicio de sesión con un código de un solo uso, búsqueda en el catálogo y exportación en CSV.",
  },
};
