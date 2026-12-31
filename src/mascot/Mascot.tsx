import { useEffect, useRef, useState } from "react";
import type { Stage } from "./stage";

/** The character's animations, by the names they have in the model. */
export type Mood = "Repos" | "Coucou" | "Saut" | "Surprise" | "Sommeil";
/** A point of the window, in CSS pixels. */
export type Point = { x: number; y: number };

// The logo's character, in 3D (Jacques, 2026-12-31). The still stands in
// until the live one has drawn its first frame over it, and stays for reduced
// motion, data saver, or a browser without WebGL. The 3D only starts loading
// once the page itself has loaded. It is decoration: hidden from readers.
export function Mascot({
  still,
  mood,
  turn,
  look = null,
}: {
  /** the picture shown first, in public/mascot, taken with the same `turn` */
  still: "hello" | "asleep";
  mood: Mood;
  /** which way it faces, in radians: below zero, to the left */
  turn: number;
  look?: Point | null;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  // the mood when the 3D is ready, not when it was asked for
  const latest = useRef(mood);
  latest.current = mood;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || save) return;
    const off = new AbortController();
    let live: Stage | null = null;
    const start = async () => {
      try {
        const { mountStage } = await import("./stage");
        if (off.signal.aborted || !canvas.current) return;
        live = await mountStage(canvas.current, { mood: latest.current, turn, signal: off.signal });
        if (live) setStage(live);
      } catch {
        // no 3D here: the still stays
      }
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true, signal: off.signal });
    return () => {
      off.abort();
      live?.dispose();
      setStage(null);
    };
  }, [turn]);

  useEffect(() => stage?.play(mood), [stage, mood]);
  useEffect(() => stage?.look(look), [stage, look]);

  return (
    <span className="mascot" aria-hidden>
      <span className="mascot-view">
        <img src={`/mascot/${still}.webp`} alt="" width={1200} height={1040} decoding="async" />
        <canvas ref={canvas} className={stage ? "is-on" : undefined} />
      </span>
    </span>
  );
}
