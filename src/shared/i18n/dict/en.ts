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
    sub: "Anti-detect by default: bot protection is no longer a problem.",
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
      text: "Same rendering pipeline, same DOM as the real browser — there is simply nothing on screen. No display server, no virtual framebuffer, no desktop session to keep alive between runs. A scenario fits on the cheapest container you can rent, and shipping it is one process start instead of a machine with a monitor bolted to it.",
    },
    otp: {
      title: "OTP and SMS passthrough",
      text: "The code lands inside the running scenario, so sign-in completes while nobody is watching. Nothing polls a mailbox on the side, nothing waits for a person to read six digits off a phone: the session asks for the code, gets it, and carries on to the next page.",
    },
    profiles: {
      title: "Portable fingerprint profiles",
      text: "Platform, timezone and canvas pin to the profile, not the machine — move it to another host and nothing shifts. The same identity keeps its history across a laptop, a CI runner and a rented box, so a rescheduled run does not arrive looking like a device nobody has ever seen.",
    },
    traces: {
      title: "Session traces",
      text: "Every run writes a JSONL trace, so a broken session gets replayed instead of argued about. One line per event, each with its own timestamp: what was read, what was clicked, what the page looked like at that moment. Attach the file to a ticket and the failure is reproducible without a screen recording.",
    },
    challenges: {
      title: "Anti-bot challenge handling",
      text: "Managed challenges and interstitials get recognised and driven through — not waited out with a sleep and a hope. The scenario never branches on a challenge appearing; the run simply continues on the other side of it, and the trace records which one it passed.",
    },
    proxies: {
      title: "Proxy pools and rotation",
      text: "Egress per session, with the rotation policy declared next to the scenario that needs it. A pool is named once and reused everywhere, so a hundred sessions do not leave through one exit address by accident — and a burned one drops out of the rotation without a redeploy.",
    },
    concurrency: {
      title: "Parallel sessions",
      text: "One workflow, many browsers at once, with a concurrency cap and retries handling the failures. The cap is a number in the run, not a queue somebody operates: fan the same scenario out across the sessions you can afford and collect results as they land.",
    },
    api: {
      title: "Python SDK and HTTP API",
      text: "The same scenarios from Python, or over plain HTTP where there is no Node runtime to spare. One behaviour, three front doors — the TypeScript SDK, a Python client, and a request you can send from a shell — so the scenario stays the part you write once.",
    },
  },
  roadmap: {
    eyebrow: "ROADMAP",
    aria: "Woryx roadmap",
    titleTop: "The hard parts are done.",
    titleBottom: "Here is what is next.",
    tabDescription: "Description",
    tabCode: "Code",
    sketch: "Proposed API — the shape may still change.",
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
