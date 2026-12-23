import { NAME } from "../data";

/** Обложка: зимняя ночь, имя получателя и кнопка начала */
export default function Cover({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 py-16">
      {/* луна */}
      <div
        aria-hidden
        className="absolute right-[8%] top-[9%] h-20 w-20 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffbe8,#f3e3b0_55%,#d9c285)] shadow-[0_0_60px_25px_rgba(255,240,190,0.16)] md:h-24 md:w-24"
      />
      {/* тёплые пятна света */}
      <div aria-hidden className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-rose-500/15 blur-3xl" />
      <div aria-hidden className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="anim-floaty mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[12px] uppercase tracking-[0.24em] text-white/70 backdrop-blur">
          ❄ только для тебя ❄
        </div>

        <h1 className="font-hand text-7xl leading-none sm:text-8xl md:text-9xl">
          <span className="bg-gradient-to-br from-amber-200 via-rose-200 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,200,120,0.35)]">
            {NAME},
          </span>
        </h1>
        <p className="mt-2 font-display text-3xl font-semibold text-white sm:text-5xl">
          с Новым <span className="text-glow-gold text-amber-300">2027</span> годом!
        </p>

        <button
          onClick={onStart}
          className="group mt-10 inline-flex cursor-pointer items-center gap-3 rounded-full bg-gradient-to-r from-rose-500 via-red-400 to-amber-400 px-8 py-4 text-base font-semibold text-white shadow-[0_10px_40px_-8px_rgba(255,120,90,0.65)] transition hover:scale-[1.04] hover:shadow-[0_14px_50px_-6px_rgba(255,150,90,0.8)] active:scale-95"
        >
          Открыть твоё поздравление
          <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </section>
  );
}
