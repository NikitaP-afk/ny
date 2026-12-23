import { useEffect } from "react";
import {
  LETTER_CLOSING,
  LETTER_GREETING,
  LETTER_PARAGRAPHS,
  LETTER_PS,
  SIGNATURE,
} from "../data";
import Confetti from "./Confetti";

/** Главное письмо с пожеланиями — открывается зажжённой звездой */
export default function LetterModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div
      className="anim-fade fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Главное письмо"
    >
      <Confetti />
      <div className="flex min-h-full items-center justify-center p-4 py-12">
        <div className="anim-pop relative w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
          {/* сургучная печать */}
          <div className="absolute -top-6 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#e05263,#a51f33_55%,#6f1223)] font-display text-[13px] font-bold tracking-wider text-amber-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.55),inset_0_-3px_6px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.25)] ring-4 ring-[#8e1a2c]/60">
            2027
          </div>

          <div className="rounded-[20px] bg-[linear-gradient(160deg,#fffdf4_0%,#faf3e0_55%,#f4e9cf_100%)] px-6 py-10 text-zinc-800 shadow-[0_35px_90px_rgba(0,0,0,0.65)] ring-1 ring-black/10 md:px-12">
            <p className="text-center font-hand text-4xl text-[#9c2233] md:text-5xl">
              {LETTER_GREETING}
            </p>
            <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-[#c9a35e] to-transparent" />

            {LETTER_PARAGRAPHS.map((p, i) => (
              <p key={i} className="mt-5 font-display text-[17px] leading-relaxed text-zinc-700 md:text-lg">
                {p}
              </p>
            ))}

            <p className="mt-5 font-display text-sm italic text-zinc-500 md:text-base">{LETTER_PS}</p>

            <p className="mt-8 text-center font-display text-xl font-semibold text-[#9c2233] md:text-2xl">
              {LETTER_CLOSING}
            </p>
            <p className="mt-6 text-right font-hand text-3xl text-zinc-700 md:text-4xl">
              {SIGNATURE}
            </p>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={onClose}
              className="cursor-pointer rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-medium text-white/85 backdrop-blur transition hover:bg-white/15 active:scale-95"
            >
              Закрыть письмо ✉
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
