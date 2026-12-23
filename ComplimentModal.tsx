import { useEffect } from "react";
import { NAME } from "../data";

interface Props {
  text: string;
  num: number;
  total: number;
  foundCount: number;
  isLast: boolean;
  onClose: () => void;
}

/** Записка с комплиментом, найденная в шарике */
export default function ComplimentModal({ text, num, total, foundCount, isLast, onClose }: Props) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div
      className="anim-fade fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Комплимент"
    >
      <div
        className="anim-pop relative w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-b from-[#151d3d] to-[#0b1128] p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-rose-400 text-2xl shadow-[0_0_30px_rgba(255,190,110,0.5)]">
          🎁
        </div>
        <p className="text-[11px] uppercase tracking-[0.25em] text-amber-200/70">
          комплимент {num} из {total} — для {NAME}
        </p>
        <p className="mt-4 font-display text-xl italic leading-relaxed text-white/90 md:text-[26px]">
          «{text}»
        </p>
        <p className="mt-6 text-sm tracking-[0.14em] text-white/45">
          найдено: {foundCount} из {total}
        </p>
        <button
          onClick={onClose}
          className="mt-5 cursor-pointer rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-7 py-3 font-semibold text-[#241405] shadow-lg transition hover:brightness-110 active:scale-95"
        >
          {isLast ? "К звезде! ✦" : "Искать дальше"}
        </button>
      </div>
    </div>
  );
}
