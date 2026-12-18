/**
 * DATA-DRIVEN SCENES — single source of truth for every on-screen graphic in GS-Broll.
 *
 * Add one entry per card. Times come from the script SRT ("HH:MM:SS,mmm") or the project's
 * "MM:SS.FF" convention (FF = frame @ 25 fps) and are converted with tc(). Cue times inside a
 * scene are RELATIVE to the scene start (use at()). validateScenes() runs at load time and stops
 * the render if scenes overlap or a cue falls outside its card.
 *
 * Text markup: {cyan}  [red]  <azure>  "\n" = line break at a word boundary.
 *
 * To add a new kind of card:
 *  1. build the component in src/components/{cards,charts}/ and export its data type
 *  2. add `(Base & { kind: "…"; data: …Data })` to Scene below
 *  3. render it in src/scenes/SceneCard.tsx (the switch is exhaustive, TypeScript will remind you)
 */
import type { SectionData } from "../components/cards/SectionTitle";
import type { BackgroundVariant } from "../components/primitives/BrandBackground";
import { DURATION_IN_FRAMES } from "../config/video";
import { PUSH_FRAMES, type TransitionIn, type TransitionOut } from "../transitions/CardTransition";
import { tc } from "../utils/timecode";

type Base = {
  /** ASCII, used as the Remotion composition id, e.g. "S01-Intro" */
  id: string;
  from: number;
  to: number;
  background: BackgroundVariant;
  transitionIn: TransitionIn;
  transitionOut?: TransitionOut;
};

export type Scene = Base & { kind: "section"; data: SectionData };

export type SceneKind = Scene["kind"];

/** Cue relative to a scene start; a cue spoken just before the card starts shows immediately (0). */
export const at = (from: number, code: string) => Math.max(0, tc(code) - from);

/*
 * Example (fill in with the approved script, then add it to SCENES):
 *
 * const S1 = tc("00:00:10,000");
 * const S1_INTRO: Scene = {
 *   id: "S01-Intro",
 *   kind: "section",
 *   from: S1,
 *   to: tc("00:00:16,000"),
 *   background: "dark",
 *   transitionIn: { type: "rise" },
 *   data: { index: "០១", kicker: { text: "…" }, headline: { text: "…" } },
 * };
 */

export const SCENES: Scene[] = [];

/** Stops the render on duplicate ids, overlapping scenes, scenes outside the video, or cues outside their card. */
export const validateScenes = (scenes: Scene[]) => {
  const ids = new Set<string>();
  scenes.forEach((s, i) => {
    if (ids.has(s.id)) throw new Error(`Duplicate scene id ${s.id}`);
    ids.add(s.id);
    if (!/^[A-Za-z0-9-]+$/.test(s.id)) throw new Error(`${s.id}: ids must be ASCII letters, digits and "-"`);
    if (s.to <= s.from) throw new Error(`${s.id}: ends before it starts`);
    if (s.from < 0 || s.to > DURATION_IN_FRAMES) throw new Error(`${s.id}: outside the video`);
    if (i > 0 && scenes[i - 1].to > s.from) {
      // the only allowed overlap: a connected push (previous pushes out while this one pushes in)
      const pushPair = scenes[i - 1].transitionOut === "push" && s.transitionIn.type === "push";
      if (!pushPair || scenes[i - 1].to - s.from !== PUSH_FRAMES) throw new Error(`${scenes[i - 1].id} overlaps ${s.id}`);
    }
    const dur = s.to - s.from;
    const cues = JSON.stringify(s.data).match(/"at":(-?\d+)/g) ?? [];
    for (const c of cues) {
      const v = Number(c.split(":")[1]);
      if (v < 0 || v >= dur) throw new Error(`${s.id}: cue ${c} is outside the card (0–${dur})`);
    }
  });
  return scenes;
};
validateScenes(SCENES);
