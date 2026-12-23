"use client";

import {
  BatteryCharging, BusFront, CalendarCheck, Car as CarIcon, CarFront, ChevronDown, Crown, Handshake, House,
  IndianRupee, MapPin, Search, ShieldCheck, Truck, Van, X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { distanceKm, findArea, ZONES, type Area, type Zone } from "@/lib/areas";
import { CARS, CATEGORIES, type Car, type Category } from "@/lib/cars";
import { openWhatsApp } from "@/lib/config";
import Banners, { type BannerAction } from "./Banners";
import BookingSheet from "./BookingSheet";
import CarCard from "./CarCard";
import FleetSheet from "./FleetSheet";
import LocationSheet from "./LocationSheet";
import { Mark, Wordmark } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Tab = "home" | "cars" | "partner";
type Sort = "near" | "low" | "high";

const CATEGORY_ICONS: Record<Category, typeof CarIcon> = {
  Hatchback: CarIcon, Sedan: CarFront, SUV: Truck, MUV: Van, Electric: BatteryCharging, Luxury: Crown,
};

const TABS = [
  { id: "home", label: "Home", icon: House },
  { id: "cars", label: "Cars", icon: CarFront },
  { id: "partner", label: "Partner", icon: Handshake },
] as const;

const STEPS = [
  { icon: MapPin, title: "Pick your area", text: "Choose a pincode or use your location." },
  { icon: CalendarCheck, title: "Choose a car", text: "Set the pickup date, time and number of days." },
  { icon: ShieldCheck, title: "Confirm on WhatsApp", text: "Our team replies with availability and documents." },
];

const PARTNER_STEPS = [
  { icon: CarFront, title: "Share details", text: "Fill the short form and send it on WhatsApp." },
  { icon: ShieldCheck, title: "Verification", text: "We check the car and its documents with you." },
  { icon: IndianRupee, title: "Start earning", text: "Agree the terms and your car joins the fleet." },
];

const tabFromHash = (): Tab => {
  const h = window.location.hash.slice(1);
  return h === "cars" || h === "partner" ? h : "home";
};

/** Cars with their distance from the chosen area, if there is one. */
const withDistance = (area: Area | null) =>
  CARS.map((car) => ({ car, km: area ? distanceKm(area, findArea(car.hubPin)!) : undefined }));

export default function CityCruzApp() {
  const [tab, setTab] = useState<Tab>("home");
  const [area, setArea] = useState<Area | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [zone, setZone] = useState<Zone | null>(null);
  const [sort, setSort] = useState<Sort>("near");
  const [picking, setPicking] = useState(false);
  const [booking, setBooking] = useState<Car | null>(null);
  const [listing, setListing] = useState(false);

  useEffect(() => {
    // Storage can be blocked (private mode); the app still works without it.
    try {
      setArea(findArea(localStorage.getItem("cc-pin") ?? "") ?? null);
    } catch {}
    const sync = () => {
      setTab(tabFromHash());
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function selectArea(a: Area | null) {
    setArea(a);
    setZone(null);
    setSort("near");
    setPicking(false);
    try {
      if (a) localStorage.setItem("cc-pin", a.pin);
      else localStorage.removeItem("cc-pin");
    } catch {}
  }

  const go = (t: Tab) => {
    if (t === tab) window.scrollTo({ top: 0, behavior: "smooth" });
    else window.location.hash = t === "home" ? "" : t;
  };

  const nearby = withDistance(area).sort((a, b) => (a.km ?? 0) - (b.km ?? 0));
  const q = query.trim().toLowerCase();
  const results = nearby
    .filter(
      ({ car }) =>
        (!q || car.name.toLowerCase().includes(q)) &&
        (!category || car.category === category) &&
        (!zone || findArea(car.hubPin)?.zone === zone),
    )
    .sort((a, b) =>
      sort === "low" ? a.car.pricePerDay - b.car.pricePerDay
      : sort === "high" ? b.car.pricePerDay - a.car.pricePerDay
      : 0,
    );

  const reset = () => {
    setQuery("");
    setCategory(null);
    setZone(null);
  };

  function banner(action: BannerAction) {
    if (action === "fleet") return setListing(true);
    reset();
    if (action === "electric") setCategory("Electric");
    if (action === "airport") selectArea(findArea("500409")!);
    go("cars");
  }

  const chips = (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1">
      {CATEGORIES.map((c) => {
        const Icon = CATEGORY_ICONS[c];
        const on = category === c;
        return (
          <button
            key={c}
            aria-pressed={on}
            onClick={() => {
              setCategory(on ? null : c);
              if (tab !== "cars") go("cars");
            }}
            className="flex w-[74px] shrink-0 flex-col items-center gap-1.5 text-xs font-bold md:w-auto md:flex-1"
          >
            <span className={`grid size-16 place-items-center overflow-hidden rounded-[22px] transition ${on ? "bg-violet text-lime" : "bg-paper text-ink"} ${on && c === "Hatchback" ? "ring-4 ring-violet" : ""}`}>
              {c === "Hatchback" ? (
                <Image src="/hatchback.png" alt="" width={64} height={64} className="size-full object-cover" />
              ) : (
                <Icon size={26} />
              )}
            </span>
            {c}
          </button>
        );
      })}
    </div>
  );

  const cards = (list: typeof nearby) => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map(({ car, km }) => <CarCard key={car.id} car={car} km={km} onBook={() => setBooking(car)} />)}
    </div>
  );

  return (
    <div className="min-h-dvh pb-40">
      <header className="sticky top-0 z-30 rounded-b-[28px] bg-ink pt-[env(safe-area-inset-top)] text-paper">
        <div className="mx-auto max-w-5xl space-y-3 px-4 pb-4 pt-3">
          <div className="flex items-center justify-between gap-3">
            <button onClick={() => go("home")} className="flex items-center gap-2" aria-label="CityCruz home">
              <Mark /> <Wordmark className="hidden text-2xl min-[380px]:inline" />
            </button>
            <button onClick={() => setPicking(true)} className="flex min-w-0 items-center gap-2 rounded-full bg-white/12 py-2 pl-3 pr-2 text-left">
              <MapPin size={18} className="shrink-0 text-lime" />
              <span className="min-w-0 leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-white/55">Your location</span>
                <span className="block max-w-40 truncate text-sm font-bold">{area ? `${area.name} ${area.pin}` : "Select area"}</span>
              </span>
              <ChevronDown size={16} className="shrink-0" />
            </button>
          </div>
          {tab !== "partner" && (
            <label className="relative block">
              <Search className="absolute left-4 top-3.5 text-black/40" size={20} />
              <input
                type="search"
                enterKeyHint="search"
                aria-label="Search cars by name"
                placeholder="Search by car name — Creta, Swift…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (tab !== "cars") go("cars");
                }}
                className="field !rounded-full !border-0 !pl-12 !pr-4 font-medium text-ink"
              />
            </label>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-4">
        {tab === "home" && (
          <>
            <Banners onAction={banner} />
            {chips}

            <button onClick={() => setListing(true)} className="flex w-full items-center gap-4 rounded-[28px] bg-ink p-5 text-left text-paper">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lime text-ink"><Handshake size={28} /></span>
              <span>
                <span className="block font-display text-xl font-bold">Become a fleet partner</span>
                <span className="block text-sm text-white/65">Own a car in Hyderabad? Add it to CityCruz.</span>
              </span>
            </button>

            <section>
              <div className="mb-3 flex items-end justify-between gap-3">
                <h2 className="text-2xl font-bold">{area ? `Cars near ${area.name}` : "Popular in Hyderabad"}</h2>
                <button onClick={() => { reset(); go("cars"); }} className="shrink-0 text-sm font-bold text-violet">See all</button>
              </div>
              {cards(nearby.slice(0, 6))}
            </section>

            <section className="rounded-[28px] bg-paper p-5">
              <h2 className="text-2xl font-bold">How it works</h2>
              <ol className="mt-4 grid gap-4 sm:grid-cols-3">
                {STEPS.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-violet text-paper"><Icon size={20} /></span>
                    <span>
                      <span className="block font-bold">{title}</span>
                      <span className="block text-sm text-black/55">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </>
        )}

        {tab === "cars" && (
          <>
            {chips}
            <div className="space-y-3">
              <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1" role="group" aria-label="Filter by area">
                {[null, ...ZONES].map((z) => (
                  <button
                    key={z ?? "all"}
                    aria-pressed={zone === z}
                    onClick={() => setZone(z)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${zone === z ? "bg-ink text-lime" : "bg-paper"}`}
                  >
                    {z ?? "All areas"}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setPicking(true)} className="field flex min-w-0 items-center gap-2 text-left !text-sm font-bold">
                  <MapPin size={16} className="shrink-0 text-violet" />
                  <span className="truncate">{area ? `${area.name} ${area.pin}` : "Area / pincode"}</span>
                </button>
                <select aria-label="Sort cars" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field !text-sm font-bold">
                  <option value="near">{area ? "Nearest first" : "Recommended"}</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold" role="status">{results.length} car{results.length !== 1 && "s"}</h2>
              {(query || category || zone) && (
                <button onClick={reset} className="flex items-center gap-1 text-sm font-bold text-violet"><X size={16} /> Clear filters</button>
              )}
            </div>
            {results.length ? cards(results) : (
              <div className="rounded-[28px] bg-paper p-10 text-center">
                <BusFront className="mx-auto text-violet" size={44} />
                <p className="mt-3 font-display text-xl font-bold">No cars match</p>
                <p className="text-sm text-black/55">Try another name, type or area.</p>
                <button onClick={reset} className="mt-4 rounded-full bg-ink px-5 py-3 text-sm font-bold text-lime">Show all cars</button>
              </div>
            )}
          </>
        )}

        {tab === "partner" && (
          <>
            <section className="relative overflow-hidden rounded-[32px] bg-violet p-7 text-paper">
              <span className="absolute -right-20 -top-20 size-52 rounded-full border-[34px] border-lime" />
              <p className="relative text-xs font-extrabold uppercase tracking-[.25em] text-lime">Fleet partner</p>
              <h1 className="relative mt-3 text-4xl font-extrabold leading-none sm:text-6xl">Your car.<br />Our customers.</h1>
              <p className="relative mt-3 max-w-md text-white/85">Hyderabad car owners can list their car with CityCruz. Share the details and our team will take it from there.</p>
              <button onClick={() => setListing(true)} className="relative mt-5 flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-extrabold text-ink active:scale-95">
                <CarFront size={20} /> Add your car
              </button>
            </section>
            <ol className="grid gap-3 sm:grid-cols-3">
              {PARTNER_STEPS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-[24px] bg-paper p-5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-lime"><Icon size={22} /></span>
                  <h3 className="mt-3 text-lg font-bold">{title}</h3>
                  <p className="text-sm text-black/55">{text}</p>
                </li>
              ))}
            </ol>
          </>
        )}
      </main>

      <button
        onClick={() => openWhatsApp("Hi CityCruz, I need help with a car rental.")}
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-24 right-4 z-30 grid size-14 place-items-center rounded-full bg-lime text-ink shadow-xl ring-2 ring-ink"
      >
        <WhatsAppIcon size={26} />
      </button>

      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-md justify-between rounded-full bg-ink p-2 shadow-2xl">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => go(id)}
              aria-current={tab === id ? "page" : undefined}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition ${tab === id ? "bg-lime text-ink" : "text-white/70"}`}
            >
              <Icon size={20} /> {label}
            </button>
          ))}
        </div>
      </nav>

      {picking && <LocationSheet selected={area} onSelect={selectArea} onClose={() => setPicking(false)} />}
      {booking && <BookingSheet car={booking} area={area} onClose={() => setBooking(null)} />}
      {listing && <FleetSheet area={area} onClose={() => setListing(false)} />}
    </div>
  );
}
