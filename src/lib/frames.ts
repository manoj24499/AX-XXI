/**
 * Image-sequence config. Put your frames in /public/frames and name them
 * frame_0001.webp, frame_0002.webp, ... (or change the pattern below).
 */
export const FRAME_COUNT = 90;
export const frameUrl = (i: number) =>
  `/frames/frame_${String(i + 1).padStart(4, "0")}.webp`;
