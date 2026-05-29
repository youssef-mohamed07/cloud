"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { flashcardsForWeek } from "@/lib/flashcards";
import { WeekFilter } from "@/components/practice/WeekFilter";
import { Button } from "@/components/ui/Button";
import { CardsIcon, ArrowRightIcon } from "@/components/icons";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function FlashcardsClient() {
  const [week, setWeek] = useState<number | "all">("all");
  const [cards, setCards] = useState(() => shuffle(flashcardsForWeek("all")));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const total = cards.length;
  const card = cards[index];

  const onSelectWeek = (w: number | "all") => {
    setWeek(w);
    setCards(shuffle(flashcardsForWeek(w)));
    setIndex(0);
    setFlipped(false);
  };

  const move = (dir: 1 | -1) => {
    setFlipped(false);
    setIndex((i) => (i + dir + total) % total);
  };

  const reshuffle = useMemo(
    () => () => {
      setCards(shuffle(flashcardsForWeek(week)));
      setIndex(0);
      setFlipped(false);
    },
    [week]
  );

  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-28">
      <div className="mb-8">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-purple-300">
          <CardsIcon className="h-3.5 w-3.5" /> Flashcards
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Active <span className="gradient-text">recall</span>
        </h1>
        <p className="mt-3 text-slate-400">
          Tap a card to flip it. Term on the front, definition and example on the back.
        </p>
      </div>

      <div className="mb-6">
        <WeekFilter value={week} onChange={onSelectWeek} />
      </div>

      {total === 0 ? (
        <div className="glass rounded-2xl p-8 text-center text-slate-400">
          No flashcards for this selection.
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between text-sm text-slate-400">
            <span>
              Card {index + 1} of {total}
            </span>
            <button onClick={reshuffle} className="text-cyan-300 hover:text-cyan-200">
              Shuffle ↻
            </button>
          </div>

          <div className="[perspective:1600px]">
            <motion.button
              key={card.id}
              onClick={() => setFlipped((f) => !f)}
              className="relative block h-72 w-full cursor-pointer text-left [transform-style:preserve-3d]"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Front */}
              <div className="glass-strong absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/15 p-8 text-center [backface-visibility:hidden]">
                <span className="mb-3 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">
                  Week {card.week}
                </span>
                <h2 className="text-2xl font-semibold text-white sm:text-3xl">{card.front}</h2>
                <span className="mt-6 text-xs uppercase tracking-widest text-slate-500">
                  Tap to reveal
                </span>
              </div>
              {/* Back */}
              <div className="absolute inset-0 flex flex-col justify-center rounded-3xl border border-purple-400/30 bg-gradient-to-br from-purple-500/15 via-blue-500/10 to-cyan-500/10 p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-purple-300">
                  {card.front}
                </span>
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-200">
                  {card.back}
                </p>
              </div>
            </motion.button>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Button variant="secondary" onClick={() => move(-1)}>
              ← Previous
            </Button>
            <AnimatePresence mode="wait">
              <motion.span
                key={`${index}-${flipped}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-slate-500"
              >
                {flipped ? "Definition" : "Term"}
              </motion.span>
            </AnimatePresence>
            <Button onClick={() => move(1)}>
              Next
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
