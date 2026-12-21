"use client";

import { Check, LocateFixed, MapPin, Search } from "lucide-react";
import { useState } from "react";
import { AREAS, nearestArea, searchAreas, type Area } from "@/lib/areas";
import Sheet from "./Sheet";

export default function LocationSheet({
  selected, onSelect, onClose,
}: { selected: Area | null; onSelect: (a: Area | null) => void; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const results = searchAreas(query);

  function locate() {
    if (!navigator.geolocation) return setStatus("Location is not supported on this device. Search your area below.");
    setStatus("Finding your area…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { area, km } = nearestArea({ lat: coords.latitude, lng: coords.longitude });
        if (km > 25) setStatus("You seem to be outside Hyderabad. Pick a pickup area below.");
        else onSelect(area);
      },
      () => setStatus("We couldn't read your location. Allow access or search your area below."),
      { timeout: 10000 },
    );
  }

  return (
    <Sheet title="Where are you?" onClose={onClose}>
      <button onClick={locate} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet py-3.5 font-bold text-paper">
        <LocateFixed size={20} /> Use my current location
      </button>
      <p role="status" className="my-2 min-h-5 text-sm font-medium text-violet">{status}</p>

      <label className="relative block">
        <Search className="absolute left-3.5 top-3.5 text-black/40" size={20} />
        <input
          className="field !pl-11"
          placeholder="Search area or pincode"
          aria-label="Search area or pincode"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      <p className="mt-3 text-xs font-bold uppercase tracking-widest text-black/45">
        {results.length} of {AREAS.length} pincodes
      </p>
      <ul className="mt-2 h-[42dvh] space-y-2 overflow-y-auto">
        {!query && (
          <li>
            <button onClick={() => onSelect(null)} className="flex w-full items-center gap-3 rounded-2xl bg-ink p-3 text-left text-paper">
              <MapPin className="text-lime" size={20} /> <span className="font-bold">All of Hyderabad</span>
              {!selected && <Check className="ml-auto text-lime" size={20} />}
            </button>
          </li>
        )}
        {results.map((a) => (
          <li key={a.pin}>
            <button onClick={() => onSelect(a)} className="flex w-full items-center gap-3 rounded-2xl bg-paper p-3 text-left">
              <span className="rounded-lg bg-lime px-2 py-1 text-xs font-extrabold tabular-nums">{a.pin}</span>
              <span className="min-w-0">
                <span className="block font-bold">{a.name}</span>
                <span className="block truncate text-xs text-black/55">{a.localities}</span>
              </span>
              {selected?.pin === a.pin && <Check className="ml-auto shrink-0 text-violet" size={20} />}
            </button>
          </li>
        ))}
        {!results.length && <li className="p-6 text-center text-sm text-black/55">No Hyderabad area matches “{query}”.</li>}
      </ul>
    </Sheet>
  );
}
