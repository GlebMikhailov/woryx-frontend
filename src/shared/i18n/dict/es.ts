import type { Messages } from "./en";

export const es: Messages = {
  meta: {
    title: "Woryx — Automatización web para agentes de IA y scripts",
    description:
      "Con Woryx y TypeScript, tus agentes de IA pueden rellenar formularios y cotejar datos entre sistemas sin acceso a sus API. Revisa cada sesión.",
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
    ticker: ["HEADLESS CHROME", "TYPESCRIPT", "REPRODUCCIÓN"],
    titleTop: "Dale un navegador a tu agente de IA.",
    titleBottom: "Revisa cada paso.",
    sub: "Automatiza tareas en aplicaciones web incluso sin acceso a sus API. Tu agente puede rellenar formularios y cotejar datos entre sistemas. Reproduce la sesión para revisar sus acciones.",
    cta: "Ver el ejemplo",
  },
  footer: {
    tagline: "Automatización web para agentes de IA y scripts",
  },
  status: {
    shipped: "Disponible",
    building: "En desarrollo",
    next: "Siguiente",
  },
  capabilities: {
    "headless-chrome": {
      title: "Chrome en un contenedor",
      text: "Ejecuta Chrome en un servidor con el DOM habitual, sin configurar un escritorio ni una pantalla virtual.",
    },
    otp: {
      title: "Códigos de un solo uso",
      text: "Woryx entrega el código al flujo en ejecución para que pueda iniciar sesión sin intervención manual.",
    },
    profiles: {
      title: "Perfiles portátiles",
      text: "Pasa del portátil al servidor sin perder la configuración de plataforma, zona horaria y canvas del perfil.",
    },
    traces: {
      title: "Reproducción de sesiones",
      text: "¿Tu agente eligió otro producto? Reproduce la sesión para ver la página en el momento del clic. La traza JSONL incluye la hora de cada evento.",
    },
    challenges: {
      title: "Verificaciones del sitio",
      text: "Woryx detecta las páginas de verificación y las registra en la traza para que sepas cuándo apareció cada control.",
    },
    proxies: {
      title: "Grupos de proxies y rotación",
      text: "Asigna un grupo de proxies a cada sesión y define las reglas de rotación en tu código.",
    },
    concurrency: {
      title: "Sesiones paralelas",
      text: "Consulta varios catálogos a la vez. Limita las sesiones simultáneas y recoge los resultados a medida que llegan.",
    },
    api: {
      title: "SDK de Python y API HTTP",
      text: "Ejecuta flujos desde Python o envía solicitudes HTTP desde tu servicio.",
    },
  },
  roadmap: {
    eyebrow: "HOJA DE RUTA",
    aria: "Hoja de ruta de Woryx",
    titleTop: "Qué puedes usar hoy",
    titleBottom: "y qué viene después",
  },
  pricing: {
    eyebrow: "PRECIOS",
    aria: "Precios de Woryx",
    titleTop: "De tu primer script",
    titleBottom: "al uso en equipo",
    priceCustom: "A convenir",
    plans: {
      free: {
        tagline: "Para explorar el SDK",
        features: [
          "1 clave",
          "Perfil de Chrome sin emulación",
          "Actualizaciones automáticas",
        ],
      },
      pro: {
        tagline: "Para flujos que requieren iniciar sesión",
        features: [
          "Todo lo incluido en Free",
          "Acceso con código de un solo uso (OTP)",
          "Emulación del navegador Chrome",
        ],
      },
      enterprise: {
        tagline: "Para equipos con requisitos específicos",
        features: [
          "Todo lo incluido en Pro",
          "Responsable de soporte dedicado",
        ],
        optionsLabel: "Opciones a convenir",
        options: [
          "Número de claves y límites de uso",
          "Asistencia para integrar el SDK",
          "Soporte prioritario y tiempos de respuesta (SLA)",
          "Desarrollo de funciones a medida",
          "Condiciones de licencia",
        ],
      },
    },
  },
  request: {
    eyebrow: "SOLICITAR UNA DEMO",
    titleTop: "¿Qué tarea le darías",
    titleBottom: "a tu agente?",
    lede: "Cuéntanos un caso concreto. En la demo veremos cómo iniciar sesión, recopilar datos y revisar las acciones del agente.",
  },
  form: {
    email: "Correo de trabajo",
    emailPlaceholder: "you@company.com",
    company: "Empresa",
    companyPlaceholder: "Dónde trabajas",
    task: "¿Qué debe hacer tu agente o script?",
    taskPlaceholder: "Entrar al portal del proveedor y exportar las existencias por almacén a CSV.",
    consent: "Acepto que Woryx me contacte sobre esta solicitud.",
    submit: "Solicitar una demo",
    doneTitle: "Gracias — te contactaremos sobre tu demo.",
    doneText:
      "Mientras tanto, el Example de arriba recorre el mismo flujo de principio a fin: inicio de sesión con un código de un solo uso, búsqueda en el catálogo y exportación en CSV.",
  },
};
