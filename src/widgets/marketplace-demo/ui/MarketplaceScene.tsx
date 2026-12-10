import { ProductArt, products } from "./ProductArt";
import styles from "./demo.module.css";

import { frames } from "../model/workflow";
function Typing({
  x,
  y,
  value,
  delay = 0,
  speed = 65,
}: {
  x: number;
  y: number;
  value: string;
  delay?: number;
  speed?: number;
}) {
  return (
    <text x={x} y={y}>
      {Array.from(value, (character, index) => (
        <tspan
          key={index}
          className={styles.character}
          style={{
            animationDelay: `calc(${delay + index * speed}ms - var(--frame-time))`,
          }}
        >
          {character}
        </tspan>
      ))}
    </text>
  );
}

function Storefront() {
  return (
    <g>
      <text x="44" y="106" className={styles.wordmark}>
        Example Market
      </text>
      <text x="44" y="163" className={styles.headline}>
        Everyday
      </text>
      <text x="44" y="201" className={styles.headline} fill="#ff9ccd">
        objects.
      </text>
      <rect x="44" y="228" width="114" height="35" rx="6" fill="#fab5db" />
      <text x="101" y="251" textAnchor="middle" fill="#301624">
        Sign in ↗
      </text>
      <g transform="translate(358 168)">
        <circle r="73" fill="url(#product-halo)" />
        <ellipse
          rx="81"
          ry="33"
          fill="none"
          stroke="#975374"
          transform="rotate(-32)"
        />
        <g transform="scale(1.7)" fill="#a24b7a" color="#f99bcf">
          <ProductArt shape="headphones" />
        </g>
      </g>
      <path
        className={styles.pointer}
        d="m0 0 4 20 5-7 8-2z"
        fill="#f3eff5"
        stroke="#3d2233"
      />
    </g>
  );
}

function SignIn() {
  return (
    <g>
      <text x="61" y="100" className={styles.wordmark}>
        Sign in to Example Market
      </text>
      <text x="61" y="128" className={styles.caption}>
        Login
      </text>
      <rect
        className={styles.field}
        x="61"
        y="136"
        width="378"
        height="32"
        rx="5"
      />
      <Typing x={74} y={157} value="demo@market.example" delay={220} />
      <text x="61" y="190" className={styles.caption}>
        Password
      </text>
      <rect
        className={styles.field}
        x="61"
        y="198"
        width="378"
        height="32"
        rx="5"
      />
      <Typing x={74} y={219} value="••••••••" delay={1720} speed={110} />
      <rect
        className={styles.field}
        x="61"
        y="236"
        width="158"
        height="22"
        rx="4"
      />
      <rect
        x="68"
        y="241"
        width="12"
        height="12"
        rx="2"
        fill="none"
        stroke="#8a6a80"
      />
      <path
        className={styles.character}
        style={{ animationDelay: "calc(3.5s - var(--frame-time))" }}
        d="m70.5 247 2.5 3 5-6.5"
        fill="none"
        stroke="#9bdeca"
        strokeWidth="2"
      />
      <text x="88" y="251" fontSize="10" fill="#bca8b7">
        I&apos;m not a robot
      </text>
      <rect x="61" y="264" width="378" height="29" rx="5" fill="#f6add2" />
      <text
        x="250"
        y="283"
        textAnchor="middle"
        fill="#331b29"
        className={styles.hide}
        style={{ animationDelay: "calc(4.4s - var(--frame-time))" }}
      >
        Sign in
      </text>
      <rect
        className={styles.press}
        x="61"
        y="264"
        width="378"
        height="29"
        rx="5"
        style={{ animationDelay: "calc(4.25s - var(--frame-time))" }}
      />
      <circle
        className={styles.spinner}
        cx="250"
        cy="278.5"
        r="7.5"
        pathLength="100"
        strokeDasharray="25 75"
        style={{
          animationDelay:
            "calc(4.4s - var(--frame-time)), calc(4.4s - var(--frame-time))",
        }}
      />
      <path
        className={styles.signInPointer}
        d="m0 0 4 20 5-7 8-2z"
        fill="#f3eff5"
        stroke="#3d2233"
      />
    </g>
  );
}

function Verification() {
  return (
    <g>
      <text x="60" y="106" className={styles.wordmark}>
        Verify your login
      </text>
      <text x="60" y="142" className={styles.caption}>
        One-time code
      </text>
      {Array.from("406182", (digit, i) => (
        <g key={i} transform={`translate(${60 + i * 64} 159)`}>
          <rect width="56" height="55" rx="8" className={styles.field} />
          <text
            x="28"
            y="36"
            textAnchor="middle"
            fill="#abe9d7"
            fontSize="26"
            className={styles.character}
            style={{
              animationDelay: `calc(${400 + i * 230}ms - var(--frame-time))`,
            }}
          >
            {digit}
          </text>
        </g>
      ))}
      <rect x="60" y="237" width="376" height="36" rx="6" fill="#f6add2" />
      <text
        x="248"
        y="261"
        textAnchor="middle"
        fill="#331b29"
        className={styles.hide}
        style={{ animationDelay: "calc(2.45s - var(--frame-time))" }}
      >
        Verify
      </text>
      <rect
        className={styles.press}
        x="60"
        y="237"
        width="376"
        height="36"
        rx="6"
        style={{ animationDelay: "calc(2.3s - var(--frame-time))" }}
      />
      <circle
        className={styles.spinner}
        cx="248"
        cy="255"
        r="7.5"
        pathLength="100"
        strokeDasharray="25 75"
        style={{
          animationDelay:
            "calc(2.45s - var(--frame-time)), calc(2.45s - var(--frame-time))",
        }}
      />
    </g>
  );
}

function Catalog() {
  return (
    <g>
      <rect
        x="359"
        y="78"
        width="104"
        height="27"
        rx="5"
        className={styles.field}
      />
      <text x="411" y="96" textAnchor="middle" fontSize="13">
        Export CSV
      </text>
      <text x="36" y="99" className={styles.wordmark}>
        Catalog
      </text>
      <rect
        x="36"
        y="113"
        width="428"
        height="33"
        rx="6"
        className={styles.field}
      />
      <g fill="none" stroke="#c6a9c1" strokeWidth="2">
        <circle cx="53" cy="128" r="5" />
        <path d="m57 132 4 4" />
      </g>
      <Typing x={71} y={135} value="everyday objects" delay={170} speed={62} />
      {products.map((p, i) => (
        <g key={p.shape} transform={`translate(${36 + i * 144} 159)`}>
          <g clipPath="url(#card-clip)">
            <rect width="138" height="124" rx="7" fill="#211a23" stroke="#523949" />
            <g
              className={styles.skeleton}
              style={{
                animationDelay: `calc(${1400 + i * 320}ms - var(--frame-time))`,
              }}
            >
              <use href="#skeleton-blocks" fill="#2f2634" />
              <g className={styles.shimmer} opacity=".38">
                <use href="#sweep-band" />
              </g>
              <g mask="url(#skeleton-mask)">
                <g className={styles.shimmer}>
                  <use href="#sweep-band" />
                </g>
              </g>
            </g>
          </g>
          <g
            className={styles.result}
            style={{
              animationDelay: `calc(${1400 + i * 320}ms - var(--frame-time))`,
            }}
          >
            <rect
              width="138"
              height="124"
              rx="7"
              fill="#211a23"
              stroke="#523949"
            />
            <rect
              x="5"
              y="5"
              width="128"
              height="71"
              rx="4"
              fill={p.shade}
              fillOpacity=".22"
            />
            <g transform="translate(69 40)" fill={p.shade} color={p.accent}>
              <ProductArt shape={p.shape} />
            </g>
            <text x="10" y="96">
              {p.title}
            </text>
            <text x="10" y="116" fill={p.accent}>
              {p.price}
            </text>
          </g>
        </g>
      ))}
    </g>
  );
}

function Export({ complete }: { complete: boolean }) {
  return (
    <g>
      <g transform="translate(100 163)">
        <circle r="51" fill="url(#product-halo)" />
        <circle r="44" fill="none" stroke="#4b3546" strokeWidth="2" />
        <circle
          className={complete ? undefined : styles.ring}
          r="44"
          fill="none"
          stroke="#93e0ca"
          strokeWidth="2"
          pathLength="100"
          strokeDasharray="100"
          transform="rotate(-90)"
        />
        <path
          d="M-19-26H7l14 14v40h-40z"
          fill="#372635"
          stroke="#f4b7da"
          strokeWidth="2"
        />
        <path
          d="M7-26v14h14M-10 0h19m-19 8H9m-19 8H4"
          fill="none"
          stroke="#f4b7da"
        />
      </g>
      <text x="100" y="239" textAnchor="middle" className={styles.caption}>
        {complete ? "✓ Saved" : "Writing…"}
      </text>
      <text x="170" y="111" className={styles.wordmark}>
        products.csv
      </text>
      <text x="170" y="142" className={styles.caption}>
        PRODUCT
      </text>
      <text x="452" y="142" textAnchor="end" className={styles.caption}>
        PRICE
      </text>
      {products.map((p, i) => (
        <g
          key={p.shape}
          className={complete ? undefined : styles.result}
          style={{
            animationDelay: `calc(${300 + i * 420}ms - var(--frame-time))`,
          }}
        >
          <path d={`M170 ${152 + i * 34}h282`} stroke="#46313e" />
          <text x="170" y={174 + i * 34}>
            {p.title}
          </text>
          <text x="452" y={174 + i * 34} textAnchor="end" fill={p.accent}>
            {p.price}
          </text>
        </g>
      ))}
      <text x="170" y="277" className={styles.caption}>
        3 records · CSV / UTF-8
      </text>
    </g>
  );
}

// Two quarter-circle Béziers projected at the current longitude.
function longitudePath(angle: number) {
  const x = 68 * Math.sin(angle);
  const control = x * 0.552285;
  return `M0 -68C${control} -68 ${x} -37.56 ${x} 0S${control} 68 0 68`;
}

const meridianValues = Array.from({ length: 33 }, (_, i) =>
  longitudePath(-Math.PI / 2 + i * Math.PI / 32),
).join(";");

export function MarketplaceScene({ step }: { step: number }) {
  const frame = frames[step];
  const id = frame.id;

  return (
    <svg
      className={styles.scene}
      viewBox="18 62 464 238"
      role="img"
      aria-label="Browser automation demo: open Example Market, sign in with a masked password, tick the captcha and a one-time code, search the catalog, and export three products to CSV."
    >
      <defs>
        <radialGradient id="globe-light" cx="30%" cy="20%" r="88%">
          <stop stopColor="#f4b0d7" />
          <stop offset=".38" stopColor="#98567f" />
          <stop offset=".78" stopColor="#44223e" />
          <stop offset="1" stopColor="#201522" />
        </radialGradient>
        <radialGradient id="product-halo">
          <stop stopColor="#854269" />
          <stop offset="1" stopColor="#352131" />
        </radialGradient>
        <clipPath id="card-clip">
          <rect width="138" height="124" rx="7" />
        </clipPath>
        <g id="skeleton-blocks">
          <rect x="5" y="5" width="128" height="71" rx="4" />
          <rect x="11" y="88" width="84" height="8" rx="4" />
          <rect x="11" y="106" width="46" height="8" rx="4" />
        </g>
        <mask id="skeleton-mask">
          <use href="#skeleton-blocks" fill="#fff" />
        </mask>
        <g id="sweep-band">
          <rect
            x="-100"
            width="100"
            height="124"
            transform="skewX(-16)"
            fill="url(#shimmer-band)"
          />
        </g>
        <linearGradient id="shimmer-band">
          <stop stopColor="#f3e7ef" stopOpacity="0" />
          <stop offset=".14" stopColor="#f6add2" stopOpacity=".03" />
          <stop offset=".28" stopColor="#f8c2de" stopOpacity=".09" />
          <stop offset=".38" stopColor="#facfe8" stopOpacity=".17" />
          <stop offset=".46" stopColor="#ffeaf6" stopOpacity=".26" />
          <stop offset=".5" stopColor="#fff4fb" stopOpacity=".3" />
          <stop offset=".54" stopColor="#ffeaf6" stopOpacity=".26" />
          <stop offset=".62" stopColor="#f3d9ea" stopOpacity=".17" />
          <stop offset=".72" stopColor="#cfd6e2" stopOpacity=".09" />
          <stop offset=".86" stopColor="#9bdeca" stopOpacity=".03" />
          <stop offset="1" stopColor="#f3e7ef" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g
        key={id === "done" ? "export" : id}
        className={id === "open" || id === "done" ? undefined : styles.panel}
      >
        {step === 0 && (
          <g>
            <g transform="translate(250 161)">
              <ellipse
                rx="101"
                ry="39"
                transform="rotate(-18)"
                stroke="#ce87b2"
                fill="none"
                strokeWidth=".7"
              />
              <circle
                r="68"
                fill="url(#globe-light)"
                stroke="#e0a9ce"
                strokeWidth=".8"
              />
              <g
                transform="rotate(-18)"
                fill="none"
                stroke="#f6cfea"
                strokeWidth=".65"
                opacity=".8"
              >
                {Array.from({ length: 8 }, (_, index) => (
                  <path
                    key={index}
                    d={longitudePath(-Math.PI / 2 + index * Math.PI / 8)}
                  >
                    <animate attributeName="d" values={meridianValues}
                      dur="12s" begin={`-${index * 1.5}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;1;0"
                      keyTimes="0;.05;.95;1" dur="12s"
                      begin={`-${index * 1.5}s`} repeatCount="indefinite" />
                  </path>
                ))}
                {[-48, -26, 0, 26, 48].map((y) => (
                  <ellipse
                    key={y}
                    cy={y}
                    rx={Math.sqrt(68 ** 2 - y ** 2)}
                    ry="7"
                  />
                ))}
              </g>
              <path
                d="M-94 32Q-50 47 15 31T98-21"
                fill="none"
                stroke="#f0bfdc"
                strokeWidth="1.2"
              />
              <circle cx="86" cy="-12" r="3" fill="#abe9d7" />
            </g>
            <text x="250" y="261" textAnchor="middle">
              Connecting to Example Market…
            </text>
          </g>
        )}
        {step === 1 && <Storefront />}
        {step === 2 && <SignIn />}
        {id === "otp" && <Verification />}
        {id === "catalog" && <Catalog />}
        {(id === "export" || id === "done") && (
          <Export complete={id === "done"} />
        )}
      </g>
    </svg>
  );
}
