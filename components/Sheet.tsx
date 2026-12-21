"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

/** Bottom sheet on phones, centred dialog on larger screens. Native <dialog> handles focus and Escape. */
export default function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="animate-sheet m-0 mx-auto mt-auto max-h-[92dvh] w-full max-w-lg overflow-hidden rounded-t-[28px] bg-mist p-0 text-ink backdrop:bg-black/70 sm:my-auto sm:rounded-[28px]"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <header className="flex items-center justify-between gap-3 px-5 pb-2 pt-4">
          <h2 id={titleId} className="text-2xl font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="grid size-10 place-items-center rounded-full bg-ink text-paper">
            <X size={20} />
          </button>
        </header>
        <div className="safe-bottom overflow-y-auto px-5">{children}</div>
      </div>
    </dialog>
  );
}
