import { BULB_COLORS, PHOTOS } from "../data";

/* Провод — квадратичная кривая Безье в viewBox 1200×420 */
const BULB_T = [0.11, 0.31, 0.5, 0.69, 0.89];
const DOT_T = [0.03, 0.175, 0.345, 0.5, 0.655, 0.825, 0.965];

function point(t: number) {
  const x = t * 100;
  const y = (((1 - t) ** 2 * 30 + 2 * (1 - t) * t * 340 + t ** 2 * 30) / 420) * 100;
  return { x, y };
}

function shade(hex: string, f = 0.45) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return `rgb(${r},${g},${b})`;
}

interface Props {
  viewed: number[];
  onBulb: (i: number) => void;
  allViewed: boolean;
  onGoTree: () => void;
}

/** Гирлянда: нажал лампочку — она зажглась и показала фото */
export default function Garland({ viewed, onBulb, allViewed, onGoTree }: Props) {
  return (
    <section id="garland" className="relative z-10 flex min-h-[100svh] items-center px-4 py-14">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-center font-display text-3xl font-semibold text-white md:text-5xl">
Вспомним лучшие моменты
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-white/60">
          Нажми на лампочку — она зажжётся и покажет ваше фото. Зажги их все,
          ничего не пропусти.
        </p>

        <div className="relative mt-10 w-full" style={{ aspectRatio: "1200 / 420" }}>
          {/* провод */}
          <svg viewBox="0 0 1200 420" className="absolute inset-0 h-full w-full" aria-hidden>
            <path d="M0,30 Q600,340 1200,30" fill="none" stroke="#1c2540" strokeWidth={5} strokeLinecap="round" />
            <path d="M0,30 Q600,340 1200,30" fill="none" stroke="#3a4670" strokeWidth={1.6} strokeLinecap="round" />
          </svg>

          {/* маленькие огоньки на проводе */}
          {DOT_T.map((t, i) => {
            const p = point(t);
            const c = BULB_COLORS[(i + 2) % BULB_COLORS.length];
            return (
              <span
                key={i}
                aria-hidden
                className="anim-twinkle absolute rounded-full"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: 6,
                  height: 6,
                  marginLeft: -3,
                  marginTop: -3,
                  background: c,
                  boxShadow: `0 0 8px ${c}`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            );
          })}

          {/* большие лампочки с фото */}
          {BULB_T.map((t, i) => {
            const p = point(t);
            const lit = viewed.includes(i);
            const c = BULB_COLORS[i];
            return (
              <button
                key={i}
                onClick={() => onBulb(i)}
                aria-label={`Лампочка ${i + 1}${lit ? " — фото посмотрено" : " — нажать, чтобы увидеть фото"}`}
                className="absolute -translate-x-1/2 cursor-pointer focus:outline-none"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                {/* цоколь */}
                <span className="mx-auto block h-2.5 w-3.5 rounded-[2px] bg-gradient-to-b from-zinc-500 to-zinc-700 shadow-[0_1px_3px_rgba(0,0,0,.5)]" />
                {/* стекло */}
                <span
                  className={`relative mx-auto mt-[2px] block transition-transform duration-200 hover:scale-110 active:scale-95 ${lit ? "" : "anim-bulb"}`}
                  style={{
                    width: "clamp(30px, 8.4vw, 52px)",
                    height: "clamp(40px, 11.2vw, 68px)",
                    borderRadius: "50% 50% 46% 46% / 56% 56% 44% 44%",
                    background: `radial-gradient(circle at 34% 28%, rgba(255,255,255,0.95), ${c} 45%, ${shade(c)} 100%)`,
                    boxShadow: lit
                      ? `0 0 26px ${c}, 0 0 60px ${c}88, inset 0 -6px 12px rgba(0,0,0,.22)`
                      : `0 0 10px ${c}66, inset 0 -6px 12px rgba(0,0,0,.3)`,
                    animationDelay: `${i * 0.35}s`,
                  }}
                >
                  {lit && (
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-emerald-600 shadow-md">
                      ✓
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 text-center text-sm tracking-[0.14em] text-white/50">
          лампочек зажжено: {viewed.length} из {PHOTOS.length}
        </div>

        {allViewed && (
          <div className="anim-pop mt-5 flex flex-col items-center gap-4">
            <div className="rounded-full border border-amber-300/30 bg-amber-300/10 px-5 py-2 text-center text-amber-100 shadow-[0_0_30px_rgba(255,200,100,0.15)]">
              Все фото найдены — гирлянда горит ради тебя 💛
            </div>
            <button
              onClick={onGoTree}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/15 active:scale-95"
            >
              Дальше — ёлка комплиментов 🎄
              <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
