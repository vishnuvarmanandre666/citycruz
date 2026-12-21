"use client";

import { ArrowRight, BadgeIndianRupee, Leaf, Plane, Zap } from "lucide-react";
import { useRef, useState } from "react";
import type { Category } from "@/lib/cars";
import CarArt from "./CarArt";

export type BannerAction = "browse" | "airport" | "electric" | "fleet";

const BANNERS: {
  action: BannerAction; icon: typeof Zap; tag: string; title: string; cta: string;
  art: Category; paint: string; box: string; pill: string; pattern: string;
}[] = [
  { action: "browse", icon: Zap, tag: "Self-drive", title: "Your city.\nYour wheels.", cta: "Explore cars", art: "SUV", paint: "#C6FF33", box: "bg-violet text-paper", pill: "bg-lime text-ink", pattern: "bg-[radial-gradient(rgba(255,255,255,.22)_6px,transparent_7px)] bg-[length:26px_26px]" },
  { action: "airport", icon: Plane, tag: "RGIA pickup", title: "Land.\nGrab keys. Go.", cta: "Airport cars", art: "MUV", paint: "#ffffff", box: "bg-ink text-paper", pill: "bg-violet text-paper", pattern: "bg-[repeating-linear-gradient(60deg,transparent_0_30px,rgba(255,255,255,.07)_30px_32px)]" },
  { action: "electric", icon: Leaf, tag: "Go electric", title: "Quiet rides,\nzero tailpipe.", cta: "View EVs", art: "Electric", paint: "#7D39EB", box: "bg-lime text-ink", pill: "bg-ink text-lime", pattern: "bg-[repeating-linear-gradient(90deg,transparent_0_16px,rgba(0,0,0,.06)_16px_18px)]" },
  { action: "fleet", icon: BadgeIndianRupee, tag: "Fleet partner", title: "Parked car?\nLet it earn.", cta: "Add your car", art: "Sedan", paint: "#C6FF33", box: "bg-violet text-paper", pill: "bg-ink text-paper", pattern: "bg-[repeating-radial-gradient(circle_at_100%_100%,transparent_0_28px,rgba(255,255,255,.1)_28px_30px)]" },
];

export default function Banners({ onAction }: { onAction: (a: BannerAction) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const go = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollBy({ left: card.getBoundingClientRect().left - el.getBoundingClientRect().left, behavior: "smooth" });
  };

  return (
    <section aria-label="Offers">
      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          const step = (el.children[0] as HTMLElement).offsetWidth + 12;
          const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
          setActive(atEnd ? BANNERS.length - 1 : Math.round(el.scrollLeft / step));
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto"
      >
        {BANNERS.map((b) => (
          <button
            key={b.action}
            onClick={() => onAction(b.action)}
            className={`relative h-52 w-[88%] shrink-0 snap-start overflow-hidden rounded-[28px] p-5 text-left md:w-[calc(50%-6px)] ${b.box}`}
          >
            <span className={`absolute inset-0 ${b.pattern}`} />
            <CarArt category={b.art} color={b.paint} className="absolute -right-4 bottom-2 w-44 sm:w-52" />
            <span className="relative flex h-full flex-col items-start justify-between">
              <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest"><b.icon size={15} /> {b.tag}</span>
              <span className="whitespace-pre-line font-display text-[28px] font-extrabold leading-[1.02] tracking-tight">{b.title}</span>
              <span className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${b.pill}`}>{b.cta} <ArrowRight size={15} /></span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-center gap-1.5">
        {BANNERS.map((b, i) => (
          <button key={b.action} aria-label={`Show banner ${i + 1}`} onClick={() => go(i)} className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-violet" : "w-2 bg-black/20"}`} />
        ))}
      </div>
    </section>
  );
}
