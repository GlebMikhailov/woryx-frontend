export const products = [
  {
    title: "Arc Audio",
    price: "$89",
    accent: "#f99bcf",
    shade: "#9e447b",
    shape: "headphones",
  },
  {
    title: "Orbit Lamp",
    price: "$64",
    accent: "#9ae6d3",
    shade: "#438f83",
    shape: "lamp",
  },
  {
    title: "Frame Mini",
    price: "$129",
    accent: "#c4afff",
    shade: "#7861ab",
    shape: "camera",
  },
] as const;

export function ProductArt({
  shape,
}: {
  shape: (typeof products)[number]["shape"];
}) {
  switch (shape) {
    case "headphones":
      return (
        <g transform="rotate(-13)">
          <path
            d="M-25 8v-9a25 25 0 0 1 50 0v9"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
          />
          <path
            d="M-28 0a28 28 0 0 1 54-10"
            fill="none"
            stroke="#ffe0ef"
            strokeWidth="2"
          />
          <rect x="-32" y="-1" width="15" height="27" rx="6" />
          <rect x="17" y="-1" width="15" height="27" rx="6" />
          <path d="M-21 3v17m48-17v17" stroke="currentColor" strokeWidth="4" />
        </g>
      );
    case "lamp":
      return (
        <g>
          <ellipse cy="28" rx="24" ry="5" />
          <path d="M-3-7h6v34h-6z" fill="currentColor" />
          <path d="M-28 1a28 28 0 0 1 56 0z" fill="currentColor" />
          <ellipse cy="1" rx="28" ry="5" />
          <ellipse cy="2" rx="19" ry="2" fill="#d2fff1" />
          <path
            d="M-20-9q4-9 13-12"
            fill="none"
            stroke="#d2fff1"
            strokeWidth="2"
          />
        </g>
      );
    case "camera":
      return (
        <g transform="rotate(8)">
          <rect x="-33" y="-18" width="66" height="42" rx="7" />
          <path d="M-30-13h60v9h-60zm10-11h14v6h-14z" fill="currentColor" />
          <circle
            cx="7"
            cy="4"
            r="15"
            fill="#342b48"
            stroke="currentColor"
            strokeWidth="4"
          />
          <circle cx="7" cy="4" r="9" fill="none" stroke="currentColor" />
          <circle cx="4" cy="0" r="3" fill="#dbceff" />
          <path
            d="M-25 1h7m-7 5h7m-7 5h7"
            stroke="currentColor"
            strokeWidth="2"
          />
        </g>
      );
  }
}
