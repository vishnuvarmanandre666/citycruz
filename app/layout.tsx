import type { Metadata, Viewport } from "next";
import { Manrope, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "CityCruz — Car Rental in Hyderabad",
  description: "Search self-drive cars by area or pincode across Hyderabad and book on WhatsApp.",
  appleWebApp: { capable: true, title: "CityCruz", statusBarStyle: "black" },
  icons: { icon: "/icon.svg", apple: "/icons/180" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${manrope.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
