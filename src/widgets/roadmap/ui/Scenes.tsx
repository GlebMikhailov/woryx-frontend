import type { CSSProperties, ReactNode } from "react";
import styles from "./scenes.module.css";

const vars = (v: Record<string, string>) => v as CSSProperties;

function Scene({
  label,
  live,
  children,
}: {
  label: string;
  live: boolean;
  children: ReactNode;
}) {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 240 130"
      role="img"
      aria-label={label}
      data-live={live}
    >
      {children}
    </svg>
  );
}

function Chrome({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <>
      <circle cx={x + 8} cy={y + 7} r="2.4" className={styles.ghost} />
      <circle cx={x + 16} cy={y + 7} r="2.4" className={styles.ghost} />
      <circle cx={x + 24} cy={y + 7} r="2.4" className={styles.ghost} />
      <rect
        x={x + 34}
        y={y + 3}
        width={w - 44}
        height="9"
        rx="4.5"
        className={styles.slot}
      />
    </>
  );
}

/* Deliberately static: the point is the price of the box, not a transition. */
function HeadlessChrome({ live }: { live: boolean }) {
  return (
    <Scene
      live={live}
      label="A large server rack needing 4 vCPU and 8 GB of RAM, struck out, next to a small one running the same page on 1 vCPU and 2 GB"
    >
      <g className={styles.struck}>
        <rect x="22" y="18" width="64" height="70" rx="5" className={styles.panel} />
        {[26, 46, 66].map((y) => (
          <g key={y}>
            <rect x="28" y={y} width="52" height="14" rx="3" className={styles.slot} />
            <circle cx="35" cy={y + 7} r="2.2" className={styles.ghost} />
            <circle cx="42" cy={y + 7} r="2.2" className={styles.ghost} />
            <rect x="52" y={y + 5} width="22" height="4" rx="2" className={styles.ghost} />
          </g>
        ))}
        <text x="86" y="14" textAnchor="end" className={styles.mono}>
          $$$
        </text>
        <text x="54" y="104" textAnchor="middle" className={styles.mono}>
          4 vCPU · 8 GB RAM
        </text>
      </g>
      <path d="M14 12L92 90" className={styles.strike} />

      <rect x="158" y="52" width="64" height="36" rx="6" className={styles.panel} />
      <rect x="158" y="52" width="64" height="36" rx="6" className={styles.strokeMint} />
      <rect x="166" y="60" width="30" height="4" rx="2" className={styles.ghost} />
      <rect x="166" y="69" width="44" height="4" rx="2" className={styles.ghost} />
      <rect x="166" y="78" width="18" height="5" rx="2.5" className={styles.mint} />
      <text x="222" y="46" textAnchor="end" className={`${styles.mono} ${styles.mint}`}>
        $
      </text>
      <text x="188" y="104" textAnchor="middle" className={styles.mono}>
        1 vCPU · 2 GB RAM
      </text>

      <text x="120" y="124" textAnchor="middle" className={styles.mono}>
        no window, same page
      </text>
    </Scene>
  );
}

function OtpPassthrough({ live }: { live: boolean }) {
  const code = "482913";
  return (
    <Scene
      live={live}
      label="A one-time code arrives on a phone and types itself into the sign-in field"
    >
      <rect x="14" y="18" width="62" height="94" rx="10" className={styles.panel} />
      <rect x="36" y="24" width="18" height="3" rx="1.5" className={styles.ghost} />
      <rect x="22" y="38" width="46" height="30" rx="7" className={styles.slot} />
      <text x="28" y="50" className={styles.mono}>Woryx</text>
      <text x="28" y="62" className={`${styles.mono} ${styles.mint}`} style={{ fontSize: 10 }}>
        {code}
      </text>
      <path d="M80 62h22" className={`${styles.rule} ${styles.dash}`} />
      <text x="110" y="42" className={styles.mono}>One-time code</text>
      {code.split("").map((digit, i) => (
        <g key={i}>
          <rect x={110 + i * 19} y="48" width="15" height="21" rx="3" className={styles.slot} />
          <text
            x={117.5 + i * 19}
            y="63"
            textAnchor="middle"
            className={`${styles.mint} ${styles.appear}`}
            style={vars({ "--d": `${0.6 + i * 0.32}s`, "--dur": "5s", fontSize: "11px" })}
          >
            {digit}
          </text>
        </g>
      ))}
      <path
        d="M112 88l6 6 12-14"
        className={`${styles.strokeMint} ${styles.draw}`}
        style={vars({ "--len": "30", "--dur": "5s", "--d": "2.6s" })}
      />
      <text x="136" y="92" className={`${styles.mono} ${styles.appear}`} style={vars({ "--d": "3s", "--dur": "5s" })}>
        verified, no human
      </text>
    </Scene>
  );
}

function Profiles({ live }: { live: boolean }) {
  const rows = [
    ["platform", "macos"],
    ["timezone", "UTC+3"],
    ["canvas", "9f2c"],
  ];
  return (
    <Scene
      live={live}
      label="One fingerprint profile attached alternately to two different hosts"
    >
      <rect x="10" y="44" width="26" height="42" rx="4" className={styles.panel} />
      <rect x="204" y="44" width="26" height="42" rx="4" className={styles.panel} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={15} y={52 + i * 11} width="16" height="3" rx="1.5" className={styles.ghost} />
          <rect x={209} y={52 + i * 11} width="16" height="3" rx="1.5" className={styles.ghost} />
        </g>
      ))}
      <path d="M36 58h26M178 58h26" className={`${styles.strokePink} ${styles.pulse}`} style={vars({ "--dur": "6s" })} />
      <path d="M36 72h26M178 72h26" className={`${styles.strokePink} ${styles.pulse}`} style={vars({ "--dur": "6s", "--d": "3s" })} />
      <rect x="62" y="18" width="116" height="94" rx="8" className={styles.panel} />
      <text x="74" y="34" className={styles.mono}>profile-01</text>
      {rows.map(([key, value], i) => (
        <g key={key}>
          <text x="74" y={56 + i * 18} className={styles.mono}>{key}</text>
          <text x="166" y={56 + i * 18} textAnchor="end" className={`${styles.mono} ${styles.mint}`} style={{ fontSize: 9.5 }}>
            {value}
          </text>
          <rect x="74" y={61 + i * 18} width="92" height="1" className={styles.ghost} />
        </g>
      ))}
      <text x="14" y="100" className={`${styles.mono} ${styles.swap}`} style={vars({ "--dur": "6s" })}>host-a</text>
      <text x="204" y="100" className={`${styles.mono} ${styles.swap}`} style={vars({ "--dur": "6s", "--d": "3s" })}>host-b</text>
      <text x="120" y="126" textAnchor="middle" className={styles.mono}>identical on both</text>
    </Scene>
  );
}

function Traces({ live }: { live: boolean }) {
  const lines = [
    '{"t":0,"ev":"launch"}',
    '{"t":12,"ev":"click"}',
    '{"t":48,"ev":"otp"}',
    '{"t":91,"ev":"export"}',
    '{"t":96,"ev":"close"}',
  ];
  return (
    <Scene live={live} label="A terminal writing trace lines while a playhead sweeps back over them">
      <rect x="14" y="14" width="212" height="102" rx="8" className={styles.panel} />
      <path d="M14 22a8 8 0 0 1 8-8h196a8 8 0 0 1 8 8v10H14z" className={styles.bar} />
      <Chrome x={20} y={16} w={200} />
      {lines.map((line, i) => (
        <text
          key={line}
          x="26"
          y={48 + i * 14}
          className={`${styles.mono} ${styles.appear}`}
          style={vars({ "--d": `${0.4 + i * 0.5}s`, "--dur": "6s" })}
        >
          {line}
        </text>
      ))}
      <g className={styles.sweep} style={vars({ "--dx": "-176px", "--dur": "6s", "--d": "3s" })}>
        <rect x="206" y="38" width="1.6" height="72" className={styles.pink} />
        <path d="M203 38h8l-4 5z" className={styles.pink} />
      </g>
      <text x="26" y="126" className={`${styles.mono} ${styles.appear}`} style={vars({ "--d": "3.4s", "--dur": "6s" })}>
        session.trace — replaying
      </text>
    </Scene>
  );
}

function Challenges({ live }: { live: boolean }) {
  return (
    <Scene
      live={live}
      label="A managed challenge spinner resolves into a tick and the page content appears"
    >
      <path
        d="M46 22l22 8v22c0 15-10 25-22 30-12-5-22-15-22-30V30z"
        className={styles.panel}
      />
      <circle cx="46" cy="54" r="13" className={styles.rule} />
      <g className={styles.dissolve} style={vars({ "--dur": "6s" })}>
        <circle
          cx="46"
          cy="54"
          r="13"
          className={`${styles.strokePink} ${styles.spin}`}
          strokeDasharray="20 62"
        />
      </g>
      <path
        d="M39 54l5 6 10-13"
        className={`${styles.strokeMint} ${styles.draw}`}
        style={vars({ "--len": "30", "--dur": "6s", "--d": "2s" })}
      />
      <rect x="92" y="20" width="134" height="90" rx="8" className={styles.panel} />
      <rect x="104" y="34" width="60" height="8" rx="4" className={styles.ghost} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x="104"
          y={56 + i * 15}
          width={i === 2 ? 54 : 110}
          height="8"
          rx="4"
          className={`${styles.ghost} ${styles.appear}`}
          style={vars({ "--d": `${2.6 + i * 0.4}s`, "--dur": "6s" })}
        />
      ))}
      <text x="14" y="126" className={`${styles.mono} ${styles.appear}`} style={vars({ "--d": "3.6s", "--dur": "6s" })}>
        challenge cleared, page served
      </text>
    </Scene>
  );
}

function Proxies({ live }: { live: boolean }) {
  const nodes = [
    { y: 24, tag: "eu-1", ip: "185.24.7.11" },
    { y: 49, tag: "us-3", ip: "91.108.4.52" },
    { y: 74, tag: "ap-2", ip: "45.77.19.8" },
    { y: 99, tag: "sa-1", ip: "177.8.34.120" },
  ];
  return (
    <Scene
      live={live}
      label="Traffic leaving one browser and rotating through four proxy nodes before reaching the target"
    >
      <rect x="10" y="48" width="28" height="28" rx="5" className={styles.panel} />
      <rect x="15" y="55" width="18" height="3" rx="1.5" className={styles.ghost} />
      <rect x="15" y="62" width="12" height="3" rx="1.5" className={styles.ghost} />
      {nodes.map((node, i) => (
        <g key={node.tag}>
          <path d={`M38 62 L96 ${node.y}`} className={styles.rule} />
          <path
            d={`M38 62 L96 ${node.y}`}
            className={`${styles.strokePink} ${styles.pulse}`}
            style={vars({ "--dur": "4s", "--d": `${i * 1}s` })}
          />
          <circle cx="103" cy={node.y} r="6.5" className={styles.panel} />
          <text x="115" y={node.y + 3} className={styles.mono}>{node.tag}</text>
        </g>
      ))}
      <circle cx="200" cy="62" r="17" className={styles.panel} />
      <ellipse cx="200" cy="62" rx="7" ry="17" className={styles.rule} />
      <path d="M183 62h34M186 52h28M186 72h28" className={styles.rule} />
      {nodes.map((node, i) => (
        <text
          key={node.ip}
          x="200"
          y="96"
          textAnchor="middle"
          className={`${styles.mono} ${styles.mint} ${styles.swap}`}
          style={vars({ "--dur": "4s", "--d": `${i * 1}s` })}
        >
          {node.ip}
        </text>
      ))}
      <text x="10" y="126" className={styles.mono}>one session, rotating egress</text>
    </Scene>
  );
}

function Concurrency({ live }: { live: boolean }) {
  return (
    <Scene
      live={live}
      label="One workflow fanned out into five browser sessions running at the same time"
    >
      <text x="14" y="20" className={styles.mono}>1 workflow</text>
      <text x="226" y="20" textAnchor="end" className={`${styles.mono} ${styles.mint}`}>5 / 8 sessions</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path d={`M22 ${40 + i * 18}h196`} className={styles.rule} />
          <rect
            x="22"
            y={36 + i * 18}
            width="20"
            height="9"
            rx="3"
            className={`${i % 2 ? styles.mint : styles.pink} ${styles.travel}`}
            style={vars({
              "--dx": "176px",
              "--dur": `${2.6 + i * 0.35}s`,
              "--d": `${i * 0.28}s`,
            })}
          />
        </g>
      ))}
      <path d="M14 34v76" className={styles.rule} />
      <text x="120" y="126" textAnchor="middle" className={styles.mono}>fan-out with a concurrency cap</text>
    </Scene>
  );
}

function RuntimeApi({ live }: { live: boolean }) {
  return (
    <Scene
      live={live}
      label="The same scenario called from Python and over HTTP, returning 200"
    >
      <rect x="12" y="18" width="90" height="92" rx="8" className={styles.panel} />
      <text x="22" y="34" className={`${styles.mono} ${styles.mint}`}>python</text>
      <rect x="22" y="44" width="62" height="5" rx="2.5" className={styles.ghost} />
      <rect x="22" y="56" width="48" height="5" rx="2.5" className={styles.ghost} />
      <rect x="22" y="68" width="56" height="5" rx="2.5" className={styles.ghost} />
      <text x="22" y="94" className={styles.mono}>run(scenario)</text>

      <rect x="138" y="18" width="90" height="92" rx="8" className={styles.panel} />
      <text x="148" y="34" className={`${styles.mono} ${styles.pink}`}>http</text>
      <text x="148" y="52" className={styles.mono}>POST /v1/run</text>
      <rect x="148" y="60" width="70" height="1" className={styles.ghost} />
      <text x="148" y="78" className={`${styles.mono} ${styles.mint} ${styles.appear}`} style={vars({ "--d": "2.2s", "--dur": "5s" })}>
        200 · session_id
      </text>

      <path d="M104 48h32" className={`${styles.strokePink} ${styles.dash}`} />
      <path d="M136 84h-32" className={`${styles.strokeMint} ${styles.dash}`} />
      <text x="120" y="126" textAnchor="middle" className={styles.mono}>same scenarios, any runtime</text>
    </Scene>
  );
}

export const scenes: Record<string, (props: { live: boolean }) => JSX.Element> = {
  "headless-chrome": HeadlessChrome,
  otp: OtpPassthrough,
  profiles: Profiles,
  traces: Traces,
  challenges: Challenges,
  proxies: Proxies,
  concurrency: Concurrency,
  api: RuntimeApi,
};
