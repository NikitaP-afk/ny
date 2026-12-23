import { useMemo } from "react";

/** Мерцающие звёзды на ночном небе — фиксированный фоновый слой */
export default function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        s: 1 + Math.random() * 2,
        d: Math.random() * 4,
        t: 2.6 + Math.random() * 3,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      {stars.map((st) => (
        <span
          key={st.id}
          className="anim-twinkle absolute rounded-full bg-white"
          style={{
            top: `${st.top}%`,
            left: `${st.left}%`,
            width: st.s,
            height: st.s,
            animationDelay: `${st.d}s`,
            animationDuration: `${st.t}s`,
          }}
        />
      ))}
    </div>
  );
}
