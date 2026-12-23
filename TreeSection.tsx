import { BALL_COLORS, BALL_COUNT, BALL_POSITIONS, COMPLIMENT_COUNT, EMPTY_COUNT } from "../data";

interface Props {
  found: number[];
  emptyChecked: number[];
  emptyPop: { i: number; k: number } | null;
  starLit: boolean;
  letterRead: boolean;
  starMsgK: number;
  onBall: (i: number) => void;
  onStar: () => void;
}

/** Ёлка: 15 шариков (10 с комплиментами, 5 пустых), счётчик и звезда на верхушке */
export default function TreeSection({
  found,
  emptyChecked,
  emptyPop,
  starLit,
  letterRead,
  starMsgK,
  onBall,
  onStar,
}: Props) {
  return (
    <section id="tree" className="relative z-10 flex min-h-[100svh] items-center px-4 py-14">
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="text-center font-display text-3xl font-semibold text-white md:text-5xl">
          Ёлка комплиментов
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-white/60">
          На ёлке {BALL_COUNT} шариков, и в {COMPLIMENT_COUNT} из них спрятаны
          комплименты для тебя. Остальные {EMPTY_COUNT} честно скажут «пусто».
          Нажимай на шарики и ищи — когда найдёшь все, зажжётся звезда.
        </p>

        {/* счётчик + подсказки */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <div className="rounded-full border border-amber-200/25 bg-amber-100/[0.06] px-6 py-2 font-medium tracking-[0.18em] text-amber-100 backdrop-blur">
            найдено: {found.length} из {COMPLIMENT_COUNT}
          </div>

          {starLit ? (
            <div className="anim-pop rounded-full border border-amber-300/40 bg-amber-300/10 px-5 py-2 text-center text-amber-100 shadow-[0_0_30px_rgba(255,200,100,0.25)]">
              ✦ Все комплименты найдены! Нажми на звезду — там твоё главное письмо ✦
            </div>
          ) : starMsgK > 0 ? (
            <div
              key={starMsgK}
              className="anim-pop rounded-full border border-white/15 bg-white/5 px-5 py-2 text-center text-white/70"
            >
              Звезда зажжётся, когда найдёшь все {COMPLIMENT_COUNT} комплиментов ✨
            </div>
          ) : null}
        </div>

        {/* ёлка */}
        <div
          className="relative mx-auto mt-8 w-full max-w-[520px]"
          style={{ aspectRatio: "100 / 108" }}
        >
          <svg viewBox="0 0 100 108" className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="treeA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1f7a4d" />
                <stop offset="100%" stopColor="#0e4a2e" />
              </linearGradient>
              <linearGradient id="treeB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#186a42" />
                <stop offset="100%" stopColor="#0b4028" />
              </linearGradient>
              <linearGradient id="treeC" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#125937" />
                <stop offset="100%" stopColor="#08341f" />
              </linearGradient>
              <linearGradient id="trunkG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7a4a28" />
                <stop offset="100%" stopColor="#4a2c15" />
              </linearGradient>
              <linearGradient id="starGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff3c4" />
                <stop offset="50%" stopColor="#ffd166" />
                <stop offset="100%" stopColor="#e8a020" />
              </linearGradient>
            </defs>

            {/* сугроб */}
            <ellipse cx="50" cy="100.5" rx="44" ry="6" fill="#e9f3ff" opacity="0.13" />
            <ellipse cx="50" cy="99" rx="26" ry="4.5" fill="#e9f3ff" opacity="0.2" />
            {/* ствол */}
            <rect x="45.5" y="84" width="9" height="15" rx="2" fill="url(#trunkG)" />
            {/* ярусы */}
            <path d="M50 50 L87 86 Q50 93.5 13 86 Z" fill="url(#treeC)" />
            <path d="M50 28 L77 58 Q50 64.5 23 58 Z" fill="url(#treeB)" />
            <path d="M50 8 L67 34 Q50 39.5 33 34 Z" fill="url(#treeA)" />
            {/* снег на лапах */}
            <g fill="none" stroke="#dff0ff" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round">
              <path d="M33.5 34.2 Q50 39.5 66.5 34.2" />
              <path d="M23.5 58.2 Q50 64.5 76.5 58.2" />
              <path d="M13.5 86.2 Q50 93.5 86.5 86.2" />
            </g>
            {/* мишура */}
            <g fill="none" stroke="#ffd97a" strokeOpacity="0.4" strokeWidth="0.7" strokeDasharray="1.2 2.2">
              <path d="M39 19 Q50 25.5 61 19" />
              <path d="M29 44 Q50 54 71 44" />
              <path d="M19 70 Q50 82.5 81 70" />
            </g>
          </svg>

          {/* звезда на верхушке */}
          <button
            id="tree-star"
            onClick={onStar}
            aria-label={starLit ? "Звезда зажжена — открыть главное письмо" : "Звезда пока не горит"}
            className="absolute left-1/2 top-[4.6%] z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
            style={{ width: "clamp(46px, 15%, 80px)" }}
          >
            {starLit && (
              <span className="anim-halo absolute inset-0 rounded-full bg-amber-300/30" aria-hidden />
            )}
            <span
              key={starMsgK}
              className={`relative block ${
                starLit ? "anim-star-lit" : starMsgK > 0 ? "anim-star-shake" : ""
              }`}
            >
              <svg viewBox="0 0 100 100" className="w-full drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
                <path
                  d="M50 6 L61.8 38.2 L96 39.5 L69 60.5 L78.5 93 L50 74 L21.5 93 L31 60.5 L4 39.5 L38.2 38.2 Z"
                  fill={starLit ? "url(#starGold)" : "#2a3350"}
                  stroke={starLit ? "#ffe9a0" : "#4a567c"}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          {/* шарики */}
          {BALL_POSITIONS.map((p, i) => {
            const isFound = found.includes(i);
            const isEmptyDone = emptyChecked.includes(i);
            const c = BALL_COLORS[i];
            return (
              <div
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y / 1.08}%`,
                  width: "clamp(33px, 8.6%, 48px)",
                  height: "clamp(33px, 8.6%, 48px)",
                }}
              >
                <button
                  onClick={() => onBall(i)}
                  aria-label={`Ёлочный шар ${i + 1}`}
                  className="group relative block h-full w-full cursor-pointer focus:outline-none"
                >
                  {/* шапочка */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -top-[10%] mx-auto block h-[16%] w-[22%] rounded-[2px] bg-gradient-to-b from-zinc-400 to-zinc-600"
                  />
                  {/* шар */}
                  <span
                    aria-hidden
                    className={`absolute inset-0 block rounded-full transition-all duration-300 group-hover:scale-110 group-active:scale-95 before:absolute before:-inset-1 before:rounded-full ${
                      isFound
                        ? "ring-2 ring-amber-200/80"
                        : isEmptyDone
                          ? "opacity-40 saturate-50"
                          : "anim-ball-idle"
                    }`}
                    style={{
                      background: `radial-gradient(circle at 33% 27%, rgba(255,255,255,.92) 0%, ${c}cc 22%, ${c} 58%, rgba(0,0,0,.55) 130%)`,
                      boxShadow: isFound
                        ? "0 0 16px rgba(255,215,130,.8), 0 0 34px rgba(255,190,90,.4)"
                        : undefined,
                      animationDelay: `${(i * 0.21) % 2.6}s`,
                    }}
                  >
                    {isFound && (
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white/90 drop-shadow">
                        ✦
                      </span>
                    )}
                    {isEmptyDone && !isFound && (
                      <span className="absolute inset-0 flex items-center justify-center text-[9px] text-white/75">
                        ❄
                      </span>
                    )}
                  </span>
                </button>

                {/* всплывающее «пусто» */}
                {emptyPop && emptyPop.i === i && (
                  <span
                    key={emptyPop.k}
                    className="anim-empty-pill pointer-events-none absolute left-1/2 top-0 z-30 rounded-full border border-white/20 bg-[#0d1430]/95 px-3 py-1 text-xs font-medium tracking-[0.1em] text-white/85 shadow-lg"
                  >
                    пусто
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {letterRead && (
          <div className="mt-6 text-center">
            <button
              onClick={onStar}
              className="cursor-pointer text-sm text-amber-200/80 underline-offset-4 transition hover:text-amber-200 hover:underline"
            >
              письмо прочитано ✉ открыть ещё раз
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
