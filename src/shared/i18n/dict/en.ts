/**
 * Source of truth for every user-facing string on the landing.
 * The other five dictionaries are typed as `Messages`, so a missing key is a
 * compile error — that is what enforces "always six languages".
 */
export const en = {
  meta: {
    title: "Woryx — Browser automation that finishes the job",
    description:
      "A headless Chrome driven from code: one-time codes land inside the running scenario, fingerprint profiles survive a move to another host, and every session leaves a trace you can replay.",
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
    ticker: ["HEADLESS CHROME", "OTP PASSTHROUGH", "SESSION TRACES"],
    titleTop: "Browser automation",
    titleBottom: "that finishes the job.",
    sub: "Runs that used to stall at the sign-in step complete on their own — and when one fails, you replay the trace instead of guessing what the page did.",
    cta: "Request a demo",
  },
  footer: {
    tagline: "Headless Chrome, driven from code",
  },
  status: {
    shipped: "Shipped",
    building: "Building",
    next: "Next",
  },
  capabilities: {
    "headless-chrome": {
      title: "Chrome without the window",
      text: "Same rendering pipeline, same DOM as the real browser — there is simply nothing on screen.",
    },
    otp: {
      title: "OTP and SMS passthrough",
      text: "The code lands inside the running scenario, so sign-in completes while nobody is watching.",
    },
    profiles: {
      title: "Portable fingerprint profiles",
      text: "Platform, timezone and canvas pin to the profile, not the machine — move it to another host and nothing shifts.",
    },
    traces: {
      title: "Session traces",
      text: "Every run writes a JSONL trace, so a broken session gets replayed instead of argued about.",
    },
    challenges: {
      title: "Anti-bot challenge handling",
      text: "Managed challenges and interstitials get recognised and driven through — not waited out with a sleep and a hope.",
    },
    proxies: {
      title: "Proxy pools and rotation",
      text: "Egress per session, with the rotation policy declared next to the scenario that needs it.",
    },
    concurrency: {
      title: "Parallel sessions",
      text: "One workflow, many browsers at once, with a concurrency cap and retries handling the failures.",
    },
    api: {
      title: "Python SDK and HTTP API",
      text: "The same scenarios from Python, or over plain HTTP where there is no Node runtime to spare.",
    },
  },
  roadmap: {
    eyebrow: "ROADMAP",
    aria: "Woryx roadmap",
    titleTop: "The hard parts are done.",
    titleBottom: "Here is what is next.",
  },
  pricing: {
    eyebrow: "PRICING",
    aria: "Woryx pricing",
    titleTop: "Three tiers.",
    titleBottom: "Numbers come later.",
    lede: "Prices and limits are not published yet. A row without a label is live today; Building and Next mean what they mean in the roadmap above.",
    priceTba: "Pricing TBA",
    plans: {
      free: { tagline: "Everything that ships today." },
      pro: {
        tagline: "Anti-bot handling and your own egress, on top of Free.",
        inherits: "Everything in Free, plus",
      },
      scale: {
        tagline: "Many browsers at once, driven from any runtime.",
        inherits: "Everything in Pro, plus",
      },
    },
  },
  request: {
    eyebrow: "REQUEST A DEMO",
    titleTop: "Bring your own scenario.",
    titleBottom: "We will run it end to end.",
    lede: "Tell us what you automate and we will walk through it with you — sign-in, catalog, export, and the parts that usually break.",
  },
  form: {
    email: "Work email",
    emailPlaceholder: "you@company.com",
    company: "Company",
    companyPlaceholder: "Where you work",
    task: "What do you want to automate?",
    taskPlaceholder: "Sign-in flows, catalog exports, price monitoring…",
    consent: "I agree to Woryx contacting me about this request.",
    submit: "Request a demo",
    doneTitle: "Thanks — we will be in touch about your demo.",
    doneText:
      "Meanwhile the Example above walks the same flow end to end: sign-in with a one-time code, catalog search, CSV export.",
  },
};

export type Messages = typeof en;
