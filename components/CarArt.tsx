import type { Category } from "@/lib/cars";

// Original vector illustrations, one silhouette per body type.
const BODY: Record<Category, { shell: string; glass: string }> = {
  Hatchback: {
    shell: "M14 74c0-12 6-17 22-20l24-22c5-4 10-6 18-6h50c10 0 15 4 20 12l12 20c8 2 12 7 12 16v8H14z",
    glass: "M68 52l17-16c3-3 6-4 11-4h14v20zm48-20h11c7 0 10 2 14 8l8 12h-33z",
  },
  Sedan: {
    shell: "M8 76c0-12 6-17 24-20l30-20c6-4 12-6 22-6h38c10 0 17 3 25 10l19 15c15 2 24 7 24 18v9H8z",
    glass: "M62 54l20-14c4-3 9-4 15-4h11v18zm52-18h9c8 0 12 2 18 7l13 11h-40z",
  },
  SUV: {
    shell: "M14 68c0-12 6-17 22-19l22-23c4-4 9-6 17-6h72c10 0 14 4 16 12l5 20c11 2 16 8 16 18v12H14z",
    glass: "M62 48l17-18c3-3 6-4 10-4h19v22zm52-22h31c6 0 8 2 9 7l4 15h-44z",
  },
  MUV: {
    shell: "M10 70c0-12 7-18 22-20l28-26c5-4 11-6 20-6h76c10 0 15 4 17 12l6 26c6 3 9 8 9 16v10H10z",
    glass: "M62 50l21-21c3-3 7-5 12-5h10v26zm49-26h30v26h-30zm36 0h11c6 0 8 2 9 7l5 19h-25z",
  },
  Electric: {
    shell: "M14 72c0-12 8-18 26-20l28-22c7-5 14-8 26-8h30c14 0 24 8 34 22l14 8c10 3 16 8 16 18v10H14z",
    glass: "M72 50l18-15c4-3 9-5 15-5h5v20zm44-20h8c10 0 17 6 25 20h-33z",
  },
  Luxury: {
    shell: "M6 76c0-11 7-16 26-19l38-21c8-4 14-6 26-6h28c12 0 20 3 30 11l18 13c17 2 26 8 26 19v11H6z",
    glass: "M68 55l23-13c5-3 10-5 17-5h4v18zm50-18h5c9 0 15 3 23 9l11 9h-39z",
  },
};

export default function CarArt({ category, color, className = "" }: { category: Category; color: string; className?: string }) {
  const { shell, glass } = BODY[category];
  return (
    <svg viewBox="0 0 210 112" className={className} role="img" aria-label={`${category} illustration`}>
      <ellipse cx="105" cy="101" rx="96" ry="6" fill="#000" opacity=".22" />
      <path d={shell} fill={color} stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={glass} fill="#15151c" />
      <path d="M16 74h16M178 72h15" stroke={color === "#C6FF33" ? "#7D39EB" : "#C6FF33"} strokeWidth="5" strokeLinecap="round" />
      {[56, 158].map((x) => (
        <g key={x}>
          <circle cx={x} cy="86" r="18" fill="#000" />
          <circle cx={x} cy="86" r="9" fill="#e9e9ee" />
          <circle cx={x} cy="86" r="3" fill="#000" />
        </g>
      ))}
    </svg>
  );
}
