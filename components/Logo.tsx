export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect width="48" height="48" rx="12" fill="#C6FF33" />
      <path d="M31 16a11 11 0 1 0 0 16" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
      <circle cx="34" cy="24" r="4" fill="#7D39EB" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold tracking-tight ${className}`}>
      City<span className="text-lime">Cruz</span>
    </span>
  );
}
