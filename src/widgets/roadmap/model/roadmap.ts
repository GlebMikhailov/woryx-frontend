import type { CapabilityId } from "@/shared/i18n/messages";

export type StageStatus = "shipped" | "building" | "next";

export type CodeLang = "ts" | "python" | "bash";

export interface CodeBlock {
  lang: CodeLang;
  lines: string[];
}

export interface Stage {
  id: CapabilityId;
  status: StageStatus;
  /** Sketch marks a snippet whose call surface is not built yet. */
  sketch?: boolean;
  code: CodeBlock[];
}

/* Order, status and code only — the wording lives in the six dictionaries. */
export const stages: Stage[] = [
  {
    id: "headless-chrome",
    status: "shipped",
    code: [
      {
        lang: "ts",
        lines: [
          "const browser = await new BrowserBuilder().build();",
          'await browser.open("https://market.example");',
          'const total = await browser.text("Cart total");',
          "await browser.close();",
        ],
      },
    ],
  },
  {
    id: "otp",
    status: "shipped",
    code: [
      {
        lang: "ts",
        lines: [
          'await browser.click("Sign in");',
          'await browser.waitFor("One-time code");',
          'await browser.fill("One-time code", otp);',
          'await browser.click("Verify");',
        ],
      },
    ],
  },
  {
    id: "profiles",
    status: "shipped",
    code: [
      {
        lang: "ts",
        lines: [
          "const browser = await new BrowserBuilder()",
          '  .platform("macos")',
          '  .timezone("Europe/Berlin")',
          "  .build();",
        ],
      },
    ],
  },
  {
    id: "traces",
    status: "shipped",
    code: [
      {
        lang: "ts",
        lines: [
          "// session.trace — one event per line",
          '{"seq":41,"event":"read","prop":"navigator.platform"}',
          '{"seq":42,"event":"click","target":"Sign in"}',
          '{"seq":43,"event":"navigate","path":"/catalog"}',
        ],
      },
    ],
  },
  {
    id: "challenges",
    status: "shipped",
    code: [
      {
        lang: "ts",
        lines: [
          'await browser.fill("Login", login);',
          'await browser.click("I\'m not a robot");',
          'await browser.waitFor("Welcome back");',
        ],
      },
    ],
  },
  {
    id: "proxies",
    status: "next",
    sketch: true,
    code: [
      {
        lang: "ts",
        lines: [
          "const browser = await new BrowserBuilder()",
          '  .proxy({ pool: "eu-residential", rotate: "per-session" })',
          "  .build();",
        ],
      },
    ],
  },
  {
    id: "concurrency",
    status: "next",
    sketch: true,
    code: [
      {
        lang: "ts",
        lines: [
          "const results = await run(checkout, {",
          "  concurrency: 20,",
          "  retries: 2,",
          "});",
        ],
      },
    ],
  },
  {
    id: "api",
    status: "next",
    sketch: true,
    code: [
      {
        lang: "python",
        lines: [
          "from woryx import Browser",
          "",
          "browser = Browser()",
          'browser.open("https://market.example")',
        ],
      },
      {
        lang: "bash",
        lines: [
          "curl -X POST https://api.woryx.test/v1/runs \\",
          '  -d \'{"scenario": "marketplace-export"}\'',
        ],
      },
    ],
  },
];
