import CarArt from "./CarArt";
import { Mark, Wordmark } from "./Logo";

// Pure CSS, so it paints with the first HTML and never blocks the app if JS is slow.
export default function SplashScreen() {
  return (
    <div className="splash fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink text-paper" aria-hidden>
      <div className="absolute -left-24 -top-24 size-72 rounded-full bg-violet" />
      <div className="absolute -bottom-32 -right-20 size-80 rounded-full border-[44px] border-lime" />
      <div className="animate-rise relative flex flex-col items-center gap-4">
        <Mark size={84} />
        <Wordmark className="text-5xl" />
        <p className="text-sm font-semibold tracking-[0.3em] text-white/70">HYDERABAD ON WHEELS</p>
      </div>
      <CarArt category="SUV" color="#7D39EB" className="animate-drive relative mt-8 w-56" />
      <div className="relative mt-4 h-1 w-44 overflow-hidden rounded-full bg-white/15">
        <div className="animate-load h-full bg-lime" />
      </div>
    </div>
  );
}
