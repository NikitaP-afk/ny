import { useEffect } from "react";
import { PHOTOS } from "../data";

interface Props {
  index: number;
  onClose: () => void;
  onNav: (i: number) => void;
}

/** Полароид с фото, который «выпрыгивает» из лампочки */
export default function PhotoModal({ index, onClose, onNav }: Props) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav((index + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft") onNav((index - 1 + PHOTOS.length) % PHOTOS.length);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [index, onClose, onNav]);

  const p = PHOTOS[index];

  return (
    <div
      className="anim-fade fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Фото из гирлянды"
    >
      <div className="anim-pop relative w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute -top-11 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/80 transition hover:bg-white/20"
        >
          ✕
        </button>

        <div className="-rotate-[2.2deg] rounded-[6px] bg-[#fdfcf7] p-3 shadow-[0_25px_70px_rgba(0,0,0,0.6)] ring-1 ring-black/10">
          <div className="overflow-hidden bg-zinc-200">
            <img
              src={p.src}
              alt={p.caption}
              className="max-h-[62svh] w-full bg-zinc-100 object-contain"
              draggable={false}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => onNav((index - 1 + PHOTOS.length) % PHOTOS.length)}
            aria-label="Предыдущее фото"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 active:scale-90"
          >
            ←
          </button>
          <span className="text-xs tracking-[0.2em] text-white/50">
            {index + 1} / {PHOTOS.length}
          </span>
          <button
            onClick={() => onNav((index + 1) % PHOTOS.length)}
            aria-label="Следующее фото"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 active:scale-90"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
