Drop your own animation frames here to replace the 3D satellite in the hero.

  frame_0001.webp, frame_0002.webp, ... frame_0120.webp

- Set FRAME_COUNT in src/lib/frames.ts to match how many you have.
- Use frames you made or are licensed to use (e.g. a Blender render or a video export).
- Export tip (ffmpeg):  ffmpeg -i satellite.mp4 -vf scale=1600:-1 -q:v 75 frame_%04d.webp
  (ffmpeg numbers from 0001, which matches the naming above.)
- If frame_0001.webp is missing, the page falls back to the 3D model automatically.
