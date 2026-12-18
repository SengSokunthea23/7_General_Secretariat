/**
 * Source video and composition constants.
 * Source: public/footage/GS_Version1.mp4 (originally "7_អគ្គលេខាធិការដ្ឋាន.mp4", received 2026-12-15) —
 * H.264 1920×1080, 25 fps, yuv420p, AAC 48 kHz stereo, 1295.32 s = 32 383 frames (≈ 11 Mbit/s, 1.8 GB).
 * Audio: mean −17.6 dB, peak −0.1 dB.
 */
export const SOURCE_VIDEO = "footage/GS_Version1.mp4"; // resolved with staticFile() from /public

export const FPS = 25;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const SOURCE_DURATION_SEC = 1295.32;
export const DURATION_IN_FRAMES = Math.round(SOURCE_DURATION_SEC * FPS); // 32383 (21:35:08)

/** ≈ −1 dB on the original mix (source peak is −0.1 dB, so this leaves ≈ 1 dB headroom). */
export const DEFAULT_VOLUME = 0.89;

/** Footage shown before and after each scene in the review compositions (Scenes folder). */
export const PREVIEW_PAD_FRAMES = 3 * FPS;

/**
 * MOC logo with light sweep, shown on every scene card (top-right, where the footage watermark sits).
 * logo-sweep-loop.webm is shared with the other department projects: a 200×176 crop of
 * "Header Logo Light Sweep.mov" (x 1656, y 44), one seamless 250-frame loop, lossless VP9 with alpha
 * (Chrome / Remotion Studio cannot play ProRes .mov).
 * Checked against this footage: the watermark emblem sits at ≈ x 1705–1810, y 52–160 — same place.
 */
export const LOGO_SWEEP = {
  src: "footage/logo-sweep-loop.webm",
  x: 1656,
  y: 44,
  width: 200,
  height: 176,
  loopFrames: 250,
  /** rows 0–115 of the crop = the round emblem only (the white Khmer/English text sits below) */
  emblemHeight: 115,
  /** This footage's watermark is the emblem WITHOUT text, so cards show the emblem only, to match. */
  emblemOnly: true,
} as const;
