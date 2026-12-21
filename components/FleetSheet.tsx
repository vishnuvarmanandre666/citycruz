"use client";

import { AREAS, findArea, type Area } from "@/lib/areas";
import { openWhatsApp } from "@/lib/config";
import Sheet from "./Sheet";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function FleetSheet({ area, onClose }: { area: Area | null; onClose: () => void }) {
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const home = findArea(get("pin"))!;
    const notes = get("notes");
    openWhatsApp(
      [
        "*New CityCruz fleet partner request*",
        "",
        "_Owner_",
        `Name: ${get("name")}`,
        `Mobile: ${get("phone")}`,
        `Area: ${home.name} - ${home.pin}`,
        "",
        "_Car_",
        `Model: ${get("model")}`,
        `Year: ${get("year")}`,
        `Registration: ${get("reg").toUpperCase()}`,
        `Fuel: ${get("fuel")}`,
        `Transmission: ${get("transmission")}`,
        `Kms driven: ${get("kms")}`,
        ...(notes ? [`Notes: ${notes}`] : []),
      ].join("\n"),
    );
  }

  const input = "field mt-1 font-medium";

  return (
    <Sheet title="Add your car" onClose={onClose}>
      <p className="mb-4 text-sm text-black/60">Tell us about you and your car. The details open in WhatsApp, ready to send.</p>
      <form onSubmit={submit} className="grid grid-cols-2 gap-3 text-sm font-bold">
        <label className="col-span-2">Owner name
          <input className={input} name="name" required autoComplete="name" pattern=".*\S.*" />
        </label>
        <label className="col-span-2">Mobile number
          <input className={input} name="phone" type="tel" required autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} title="10-digit Indian mobile number" placeholder="10-digit number" />
        </label>
        <label className="col-span-2">Your area
          <select className={input} name="pin" required defaultValue={area?.pin ?? ""}>
            <option value="" disabled>Select pincode</option>
            {AREAS.map((a) => <option key={a.pin} value={a.pin}>{a.pin} — {a.name}</option>)}
          </select>
        </label>
        <label className="col-span-2">Car brand and model
          <input className={input} name="model" required pattern=".*\S.*" placeholder="e.g. Hyundai Creta SX" />
        </label>
        <label>Year
          <input className={input} name="year" type="number" required min={2005} max={new Date().getFullYear()} inputMode="numeric" />
        </label>
        <label>Kms driven
          <input className={input} name="kms" type="number" required min={0} max={1000000} inputMode="numeric" />
        </label>
        <label className="col-span-2">Registration number
          <input className={`${input} uppercase`} name="reg" required pattern=".*\S.*" placeholder="TS09 AB 1234" />
        </label>
        <label>Fuel
          <select className={input} name="fuel">{["Petrol", "Diesel", "CNG", "Electric"].map((v) => <option key={v}>{v}</option>)}</select>
        </label>
        <label>Transmission
          <select className={input} name="transmission">{["Manual", "Automatic"].map((v) => <option key={v}>{v}</option>)}</select>
        </label>
        <label className="col-span-2">Anything else? (optional)
          <textarea className={input} name="notes" rows={2} maxLength={400} />
        </label>
        <label className="col-span-2 flex items-start gap-3 font-medium">
          <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-violet" />
          I own this car or am authorised to list it, and CityCruz may contact me.
        </label>
        <button className="col-span-2 flex items-center justify-center gap-2 rounded-2xl bg-violet py-4 text-base text-paper active:scale-[.98]">
          <WhatsAppIcon size={20} /> Send on WhatsApp
        </button>
      </form>
    </Sheet>
  );
}
