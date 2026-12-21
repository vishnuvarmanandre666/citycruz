"use client";

import { useState } from "react";
import { AREAS, findArea, type Area } from "@/lib/areas";
import type { Car } from "@/lib/cars";
import { inr, openWhatsApp } from "@/lib/config";
import CarArt from "./CarArt";
import Sheet from "./Sheet";
import { WhatsAppIcon } from "./WhatsAppIcon";

const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export default function BookingSheet({ car, area, onClose }: { car: Car; area: Area | null; onClose: () => void }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("10:00");
  const [days, setDays] = useState(1);
  const [pin, setPin] = useState(area?.pin ?? car.hubPin);
  const total = car.pricePerDay * days;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const pickup = findArea(pin)!;
    openWhatsApp(
      [
        "*New CityCruz booking request*",
        "",
        `Car: ${car.name} (${car.category}, ${car.transmission}, ${car.fuel})`,
        `Name: ${name.trim()}`,
        `Pickup area: ${pickup.name} - ${pickup.pin}`,
        `Pickup: ${date.split("-").reverse().join("/")} at ${time}`,
        `Duration: ${days} day${days > 1 ? "s" : ""}`,
        `Estimate: ${inr(total)} (${inr(car.pricePerDay)}/day)`,
      ].join("\n"),
    );
  }

  return (
    <Sheet title="Book your ride" onClose={onClose}>
      <div className="mb-4 flex items-center gap-3 rounded-2xl bg-ink p-3 text-paper">
        <CarArt category={car.category} color={car.color} className="w-28 shrink-0" />
        <div>
          <p className="font-display text-lg font-bold leading-tight">{car.name}</p>
          <p className="text-sm text-lime">{inr(car.pricePerDay)} / day</p>
        </div>
      </div>
      <form onSubmit={submit} className="grid grid-cols-2 gap-3 text-sm font-bold">
        <label className="col-span-2">Your name
          <input className="field mt-1 font-medium" required autoComplete="name" pattern=".*\S.*" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>Pickup date
          <input className="field mt-1 font-medium" type="date" required min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>Pickup time
          <input className="field mt-1 font-medium" type="time" required value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
        <label className="col-span-2">Pickup area
          <select className="field mt-1 font-medium" value={pin} onChange={(e) => setPin(e.target.value)}>
            {AREAS.map((a) => <option key={a.pin} value={a.pin}>{a.pin} — {a.name}</option>)}
          </select>
        </label>
        <label className="col-span-2">Number of days
          <input className="field mt-1 font-medium" type="number" inputMode="numeric" min={1} max={90} required value={days || ""} onChange={(e) => setDays(Number(e.target.value))} />
        </label>
        <div className="col-span-2 flex items-center justify-between rounded-2xl bg-lime p-4">
          <span>Estimated total</span>
          <span className="font-display text-2xl font-extrabold">{inr(total)}</span>
        </div>
        <button className="col-span-2 flex items-center justify-center gap-2 rounded-2xl bg-violet py-4 text-base text-paper active:scale-[.98]">
          <WhatsAppIcon size={20} /> Continue on WhatsApp
        </button>
        <p className="col-span-2 text-center text-xs font-medium text-black/50">Your booking is confirmed only after CityCruz replies.</p>
      </form>
    </Sheet>
  );
}
