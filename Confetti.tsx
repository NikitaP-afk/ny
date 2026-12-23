import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

const COLORS = ["#ffd166", "#ff6b81", "#63e6a2", "#74c0fc", "#c792ea", "#ffa94d", "#fff3c4"];

/** Одноразовый салют из конфетти (для письма) */
export default function Confetti() {
  const [done, setDone] = useState(false);
  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        dx: `${(Math.random() - 0.5) * 260}px`,
        rot: `${360 + Math.random() * 720}deg`,
        dur: `${2.8 + Math.random() * 2.4}s`,
        delay: `${Math.random() * 0.9}s`,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        c: COLORS[i % COLORS.length],
        round: Math.random() > 0.6,
      })),
    []
  );

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 6800);
    return () => clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="anim-confetti absolute top-0 block"
          style={
            {
              left: `${p.left}%`,
              width: p.w,
              height: p.h,
              background: p.c,
              borderRadius: p.round ? "50%" : "2px",
              "--dx": p.dx,
              "--rot": p.rot,
              "--dur": p.dur,
              "--delay": p.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
