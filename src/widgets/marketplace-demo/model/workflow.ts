export const frames = [
  {
    id: "open",
    path: "",
    label: "Opening browser",
    duration: 2300,
    code: [
      "const browser = await new BrowserBuilder().build();",
      'await browser.open("https://market.example");',
    ],
  },
  {
    id: "storefront",
    path: "/",
    label: "Opening Example Market",
    duration: 2300,
    code: ['await browser.click("Sign in");'],
  },
  {
    id: "login",
    path: "/login",
    label: "Signing in",
    duration: 5600,
    code: [
      'await browser.fill("Login", login);',
      'await browser.fill("Password", password);',
      'await browser.click("I\'m not a robot");',
      'await browser.click("Sign in");',
    ],
  },
  {
    id: "otp",
    path: "/verify",
    label: "Verifying one-time code",
    duration: 3200,
    code: [
      'await browser.waitFor("One-time code");',
      'await browser.fill("One-time code", otp);',
      'await browser.click("Verify");',
    ],
  },
  {
    id: "catalog",
    path: "/catalog",
    label: "Searching catalog",
    duration: 3900,
    code: [
      'await browser.fill("Search", "everyday objects");',
      'await browser.press("Enter");',
    ],
  },
  {
    id: "export",
    path: "/exports/products.csv",
    label: "Exporting results",
    duration: 2200,
    code: [
      'await browser.click("Export CSV");',
      'await browser.waitFor("Saved");',
    ],
  },
  {
    id: "done",
    path: "/exports/products.csv",
    label: "Export complete",
    duration: 0,
    code: [
      'const result = await browser.text("Saved");',
      "await browser.close();",
    ],
  },
] as const;
