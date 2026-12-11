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
    sub: "Antidetección por defecto: la protección anti-bot ya no es un problema.",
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
      text: "Mismo pipeline de renderizado, mismo DOM que el navegador real — simplemente no hay nada en pantalla. Sin servidor de visualización, sin framebuffer virtual, sin sesión de escritorio que mantener viva entre ejecuciones. Un escenario cabe en el contenedor más barato que puedas alquilar, y desplegarlo es arrancar un proceso en lugar de una máquina con un monitor atornillado.",
    },
    otp: {
      title: "Recepción de OTP y SMS",
      text: "El código llega al escenario en ejecución, así que el inicio de sesión se completa sin que nadie mire. Nada consulta un buzón aparte, nada espera a que una persona lea seis dígitos de un teléfono: la sesión pide el código, lo obtiene y sigue a la página siguiente.",
    },
    profiles: {
      title: "Perfiles de huella digital portables",
      text: "Plataforma, zona horaria y canvas se fijan al perfil, no a la máquina — muévelo a otro host y nada cambia. La misma identidad conserva su historial entre un portátil, un runner de CI y un servidor alquilado, de modo que una ejecución reprogramada no llegue pareciendo un dispositivo que nadie ha visto nunca.",
    },
    traces: {
      title: "Trazas de sesión",
      text: "Cada ejecución escribe una traza JSONL, así que una sesión rota se reproduce en lugar de discutirse. Una línea por evento, cada una con su propio sello de tiempo: qué se leyó, qué se pulsó, cómo se veía la página en ese momento. Adjunta el archivo a un ticket y el fallo es reproducible sin una grabación de pantalla.",
    },
    challenges: {
      title: "Gestión de desafíos anti-bot",
      text: "Los desafíos gestionados y los intersticiales se reconocen y se superan — no se esperan con un sleep y una esperanza. El escenario nunca se ramifica ante la aparición de un desafío; la ejecución simplemente continúa al otro lado, y la traza registra cuál superó.",
    },
    proxies: {
      title: "Pools de proxies y rotación",
      text: "Egreso por sesión, con la política de rotación declarada junto al escenario que la necesita. Un pool se nombra una vez y se reutiliza en todas partes, de modo que cien sesiones no salgan por accidente a través de una única dirección de salida — y uno quemado cae de la rotación sin un redespliegue.",
    },
    concurrency: {
      title: "Sesiones paralelas",
      text: "Un flujo de trabajo, muchos navegadores a la vez, con un límite de concurrencia y reintentos que gestionan los fallos. El límite es un número en la ejecución, no una cola que alguien opera: despliega el mismo escenario a lo largo de las sesiones que puedas permitirte y recoge los resultados a medida que llegan.",
    },
    api: {
      title: "SDK de Python y API HTTP",
      text: "Los mismos escenarios desde Python, o por HTTP plano donde no sobra un runtime de Node. Un comportamiento, tres puertas de entrada — el SDK de TypeScript, un cliente de Python y una petición que puedes enviar desde una consola — de modo que el escenario sigue siendo la parte que escribes una vez.",
    },
  },
  roadmap: {
    eyebrow: "HOJA DE RUTA",
    aria: "Hoja de ruta de Woryx",
    titleTop: "Lo difícil ya está hecho.",
    titleBottom: "Esto es lo que sigue.",
    tabDescription: "Descripción",
    tabCode: "Código",
    sketch: "API propuesta — la forma aún puede cambiar.",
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
