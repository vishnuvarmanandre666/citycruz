import { ImageResponse } from "next/og";

const SIZES = ["180", "192", "512"];

export const dynamicParams = false;
export const generateStaticParams = () => SIZES.map((size) => ({ size }));

export async function GET(_: Request, { params }: { params: Promise<{ size: string }> }) {
  const size = Number((await params).size);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000" }}>
        <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 48 48">
          <rect width="48" height="48" rx="12" fill="#C6FF33" />
          <path d="M31 16a11 11 0 1 0 0 16" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
          <circle cx="34" cy="24" r="4" fill="#7D39EB" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
