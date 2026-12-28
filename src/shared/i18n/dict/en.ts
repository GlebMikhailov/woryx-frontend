/**
 * Source of truth for every user-facing string on the landing.
 * The other five dictionaries are typed as `Messages`, so a missing key is a
 * compile error — that is what enforces "always six languages".
 */
export const en = {
  meta: {
    title: "Woryx — Browser automation for AI agents and scripts",
    description:
      "Use Woryx and TypeScript to automate browser tasks without API access. Let AI agents fill out forms and compare data across systems, then review each session.",
  },
  header: {
    navLabel: "Site",
    docs: "Docs",
    pricing: "Pricing",
    community: "Community",
    login: "Log in",
    language: "Language",
  },
  hero: {
    ticker: ["HEADLESS CHROME", "TYPESCRIPT", "SESSION REPLAY"],
    titleTop: "Give your AI agent a browser.",
    titleBottom: "See every step.",
    sub: "Automate work across web apps even without API access. Your agent can fill out forms and cross-check data across systems. Replay the session to review what it did.",
    cta: "Watch the example",
  },
  footer: {
    tagline: "Browser automation for AI agents and scripts",
  },
  status: {
    shipped: "Shipped",
    building: "Building",
    next: "Next",
  },
  capabilities: {
    "headless-chrome": {
      title: "Chrome in a container",
      text: "Run Chrome on a server with the DOM you expect. Skip the desktop setup and virtual display.",
    },
    otp: {
      title: "One-time code delivery",
      text: "Woryx sends the code straight to the running workflow so sign-in can finish without someone typing it in.",
    },
    profiles: {
      title: "Portable profiles",
      text: "Move a workflow from your laptop to a server. The profile keeps its platform, time zone and canvas settings.",
    },
    traces: {
      title: "Session replay",
      text: "Did your agent pick the wrong product? Replay the session to see the page at the moment it clicked. Each event gets a timestamp in the JSONL trace.",
    },
    challenges: {
      title: "Site verification checks",
      text: "Woryx recognizes verification pages and records them in the trace so you can see exactly when the site requested a check.",
    },
    proxies: {
      title: "Proxy pools and rotation",
      text: "Assign a proxy pool to each session and define rotation rules alongside your workflow.",
    },
    concurrency: {
      title: "Parallel sessions",
      text: "Check several catalogs at once. Set a session limit and collect results as each browser finishes.",
    },
    api: {
      title: "Python SDK and HTTP API",
      text: "Run browser workflows from Python or send HTTP requests from your service.",
    },
  },
  roadmap: {
    eyebrow: "ROADMAP",
    aria: "Woryx roadmap",
    titleTop: "Available today",
    titleBottom: "and coming next",
  },
  pricing: {
    eyebrow: "PRICING",
    aria: "Woryx pricing",
    titleTop: "From your first script",
    titleBottom: "to team adoption",
    priceCustom: "Custom pricing",
    plans: {
      free: {
        tagline: "Explore the SDK",
        features: [
          "1 key",
          "Chrome profile without emulation",
          "Automatic updates",
        ],
      },
      pro: {
        tagline: "Automate workflows that require sign-in",
        features: [
          "Everything in Free",
          "One-time passcode (OTP) sign-in",
          "Chrome browser emulation",
        ],
      },
      enterprise: {
        tagline: "For teams with specific requirements",
        features: [
          "Everything in Pro",
          "Dedicated support manager",
        ],
        optionsLabel: "Options to discuss",
        options: [
          "Key counts and usage limits",
          "SDK integration assistance",
          "Priority support and response times (SLA)",
          "Custom feature development",
          "Licensing terms",
        ],
      },
    },
  },
  request: {
    eyebrow: "REQUEST A DEMO",
    titleTop: "What should your agent",
    titleBottom: "do in the browser?",
    lede: "Bring one task to the demo. We’ll walk through how your agent signs in, gathers data and leaves a trace you can review.",
  },
  form: {
    email: "Work email",
    emailPlaceholder: "you@company.com",
    company: "Company",
    companyPlaceholder: "Where you work",
    task: "What should your agent or script do?",
    taskPlaceholder: "Sign in to our supplier portal and export stock levels by warehouse to CSV.",
    consent: "I agree to Woryx contacting me about this request.",
    submit: "Request a demo",
    doneTitle: "Thanks — we will be in touch about your demo.",
    doneText:
      "Meanwhile the Example above walks the same flow end to end: sign-in with a one-time code, catalog search, CSV export.",
  },
};

export type Messages = typeof en;
