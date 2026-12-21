import { Fuel, MapPin, Settings2, Users, Zap } from "lucide-react";
import { findArea } from "@/lib/areas";
import type { Car } from "@/lib/cars";
import { inr } from "@/lib/config";
import CarArt from "./CarArt";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function CarCard({ car, km, onBook }: { car: Car; km?: number; onBook: () => void }) {
  const hub = findArea(car.hubPin);
  const specs = [
    { icon: Users, label: `${car.seats} seats` },
    { icon: Settings2, label: car.transmission },
    { icon: car.fuel === "Electric" ? Zap : Fuel, label: car.fuel },
  ];
  return (
    <article className="animate-rise overflow-hidden rounded-[26px] bg-paper shadow-[0_8px_30px_-18px_rgba(0,0,0,.35)]">
      <div className="relative bg-mist px-6 pt-10">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[repeating-linear-gradient(115deg,transparent_0_22px,rgba(125,57,235,.09)_22px_34px)]" />
        <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-paper">{car.category}</span>
        {km !== undefined && (
          <span className="absolute right-3 top-3 rounded-full bg-lime px-3 py-1 text-xs font-extrabold">
            {km < 1 ? "In your area" : `${km.toFixed(1)} km away`}
          </span>
        )}
        <CarArt category={car.category} color={car.color} className="relative mx-auto w-full max-w-72" />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold leading-tight">{car.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-black/55">
          <MapPin size={14} className="text-violet" /> {hub?.name} · {car.hubPin}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
          {specs.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5">
              <Icon size={14} /> {label}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p>
            <span className="font-display text-2xl font-extrabold">{inr(car.pricePerDay)}</span>
            <span className="text-sm text-black/50"> /day</span>
          </p>
          <button onClick={onBook} className="flex items-center gap-2 rounded-full bg-violet px-5 py-3 font-bold text-paper transition active:scale-95">
            <WhatsAppIcon /> Book now
          </button>
        </div>
      </div>
    </article>
  );
}
