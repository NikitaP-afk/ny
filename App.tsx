import { useEffect, useMemo, useRef, useState } from "react";
import Cover from "./components/Cover";
import Garland from "./components/Garland";
import PhotoModal from "./components/PhotoModal";
import TreeSection from "./components/TreeSection";
import ComplimentModal from "./components/ComplimentModal";
import LetterModal from "./components/LetterModal";
import Snowfall from "./components/Snowfall";
import Starfield from "./components/Starfield";
import {
  BALL_COUNT,
  COMPLIMENTS,
  COMPLIMENT_COUNT,
  EMPTY_COUNT,
  NAME,
  PHOTOS,
} from "./data";

const LS_KEY = "ny-2027-state-v2";

type Stage = "cover" | "garland" | "tree";

interface Persisted {
  stage: Stage; // текущий экран: сначала только обложка, потом гирлянда, потом ёлка
  viewed: number[]; // посмотренные фото
  found: number[]; // найденные комплименты (индексы шариков)
  empty: number[]; // уже нажатые пустые шарики
  emptyIdx: number[]; // какие шарики пустые (перемешивается при первом запуске)
  letterRead: boolean;
}

function freshEmptyIdx(): number[] {
  const pool = Array.from({ length: BALL_COUNT }, (_, i) => i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, EMPTY_COUNT).sort((a, b) => a - b);
}

function freshState(): Persisted {
  return {
    stage: "cover",
    viewed: [],
    found: [],
    empty: [],
    emptyIdx: freshEmptyIdx(),
    letterRead: false,
  };
}

function loadState(): Persisted {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return freshState();
    const p = JSON.parse(raw) as Partial<Persisted>;
    if (!Array.isArray(p.emptyIdx) || p.emptyIdx.length !== EMPTY_COUNT) return freshState();

    const viewed = Array.isArray(p.viewed) ? p.viewed : [];
    const found = Array.isArray(p.found) ? p.found : [];
    const empty = Array.isArray(p.empty) ? p.empty : [];
    const isStage = p.stage === "cover" || p.stage === "garland" || p.stage === "tree";

    return {
      // Старые сохранения без этапа аккуратно переносим на нужный экран.
      stage: isStage
        ? (p.stage as Stage)
        : found.length > 0 || empty.length > 0 || viewed.length >= PHOTOS.length
          ? "tree"
          : viewed.length > 0
            ? "garland"
            : "cover",
      viewed,
      found,
      empty,
      emptyIdx: p.emptyIdx,
      letterRead: !!p.letterRead,
    };
  } catch {
    return freshState();
  }
}

export default function App() {
  const [st, setSt] = useState<Persisted>(loadState);
  const [photoOpen, setPhotoOpen] = useState<number | null>(null);
  const [noteBall, setNoteBall] = useState<number | null>(null);
  const [emptyPop, setEmptyPop] = useState<{ i: number; k: number } | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [starMsgK, setStarMsgK] = useState(0);
  const hintShown = useRef(false);

  /* сохранение прогресса и текущего этапа */
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(st));
    } catch {
      /* приватный режим — просто играем без сохранения */
    }
  }, [st]);

  /* при смене этапа всегда начинаем экран сверху */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [st.stage]);

  useEffect(() => {
    document.title = `${NAME}, с Новым 2027 годом! 🎄`;
  }, []);

  /* какой комплимент в каком шарике */
  const complimentMap = useMemo(() => {
    const m: Record<number, number> = {};
    let k = 0;
    for (let i = 0; i < BALL_COUNT; i++) {
      if (!st.emptyIdx.includes(i)) m[i] = k++;
    }
    return m;
  }, [st.emptyIdx]);

  const starLit = st.found.length >= COMPLIMENT_COUNT;
  const allPhotos = st.viewed.length >= PHOTOS.length;

  /* блокировка прокрутки страницы под модалками */
  const anyModal = photoOpen !== null || noteBall !== null || letterOpen;
  useEffect(() => {
    document.body.style.overflow = anyModal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyModal]);

  /* «пусто» исчезает само */
  useEffect(() => {
    if (!emptyPop) return;
    const t = setTimeout(() => setEmptyPop(null), 1400);
    return () => clearTimeout(t);
  }, [emptyPop]);

  /* подсказка у звезды исчезает сама */
  useEffect(() => {
    if (!starMsgK) return;
    const t = setTimeout(() => setStarMsgK(0), 2400);
    return () => clearTimeout(t);
  }, [starMsgK]);

  const goToStage = (stage: Stage) =>
    setSt((s) => (s.stage === stage ? s : { ...s, stage }));

  const openPhoto = (i: number) => {
    setPhotoOpen(i);
    setSt((s) => (s.viewed.includes(i) ? s : { ...s, viewed: [...s.viewed, i] }));
  };

  const onBall = (i: number) => {
    if (st.emptyIdx.includes(i)) {
      setEmptyPop({ i, k: Date.now() });
      setSt((s) => (s.empty.includes(i) ? s : { ...s, empty: [...s.empty, i] }));
      return;
    }
    setSt((s) => (s.found.includes(i) ? s : { ...s, found: [...s.found, i] }));
    setNoteBall(i);
  };

  const closeNote = () => {
    const justCompleted = st.found.length >= COMPLIMENT_COUNT && !hintShown.current;
    setNoteBall(null);
    if (justCompleted) {
      hintShown.current = true;
      setTimeout(() => {
        document.getElementById("tree-star")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 250);
    }
  };

  const onStar = () => {
    if (starLit) {
      setLetterOpen(true);
      setSt((s) => (s.letterRead ? s : { ...s, letterRead: true }));
    } else {
      setStarMsgK(Date.now());
    }
  };

  const reset = () => {
    try {
      localStorage.removeItem(LS_KEY);
    } catch {
      /* не важно */
    }
    setSt(freshState());
    setPhotoOpen(null);
    setNoteBall(null);
    setLetterOpen(false);
    setEmptyPop(null);
    setStarMsgK(0);
    hintShown.current = false;
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const noteInfo =
    noteBall !== null
      ? { text: COMPLIMENTS[complimentMap[noteBall]], num: st.found.indexOf(noteBall) + 1 }
      : null;

  const hasProgress =
    st.stage !== "cover" ||
    st.viewed.length > 0 ||
    st.found.length > 0 ||
    st.empty.length > 0 ||
    st.letterRead;

  return (
    <div className="relative min-h-screen">
      <Starfield />
      <Snowfall />

      <main className="relative z-10">
        {/* Поочерёдно: на экране всегда только один этап, без общей ленты */}
        <div key={st.stage} className="anim-stage">
          {st.stage === "cover" && <Cover onStart={() => goToStage("garland")} />}

          {st.stage === "garland" && (
            <Garland
              viewed={st.viewed}
              onBulb={openPhoto}
              allViewed={allPhotos}
              onGoTree={() => goToStage("tree")}
            />
          )}

          {st.stage === "tree" && (
            <TreeSection
              found={st.found}
              emptyChecked={st.empty}
              emptyPop={emptyPop}
              starLit={starLit}
              letterRead={st.letterRead}
              starMsgK={starMsgK}
              onBall={onBall}
              onStar={onStar}
            />
          )}
        </div>
      </main>

      {hasProgress && !anyModal && (
        <button
          onClick={reset}
          className="fixed bottom-3 right-4 z-40 cursor-pointer text-[11px] tracking-wide text-white/35 underline-offset-4 transition hover:text-white/70 hover:underline"
        >
          ↺ начать заново
        </button>
      )}

      {photoOpen !== null && (
        <PhotoModal index={photoOpen} onClose={() => setPhotoOpen(null)} onNav={openPhoto} />
      )}

      {noteBall !== null && noteInfo && (
        <ComplimentModal
          text={noteInfo.text}
          num={noteInfo.num}
          total={COMPLIMENT_COUNT}
          foundCount={st.found.length}
          isLast={st.found.length >= COMPLIMENT_COUNT}
          onClose={closeNote}
        />
      )}

      {letterOpen && <LetterModal onClose={() => setLetterOpen(false)} />}
    </div>
  );
}
