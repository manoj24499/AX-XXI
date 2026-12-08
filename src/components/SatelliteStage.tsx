"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Satellite from "./Satellite";
import FrameSequence from "./FrameSequence";
import { frameUrl } from "@/lib/frames";

// three.js only loads in the browser; the SVG drawing is the placeholder while it loads.
const SatelliteScene = dynamic(() => import("./SatelliteScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center px-4">
      <Satellite className="w-full max-w-4xl opacity-70" />
    </div>
  ),
});

/** Uses the scroll-scrubbed frame sequence if frames exist in /public/frames, else the 3D model. */
export default function SatelliteStage() {
  const [mode, setMode] = useState<"checking" | "frames" | "3d">("checking");

  useEffect(() => {
    let cancelled = false;
    fetch(frameUrl(0), { method: "HEAD" })
      .then((r) => {
        const isImage = r.ok && (r.headers.get("content-type") ?? "").startsWith("image/");
        if (!cancelled) setMode(isImage ? "frames" : "3d");
      })
      .catch(() => !cancelled && setMode("3d"));
    return () => {
      cancelled = true;
    };
  }, []);

  if (mode === "frames") return <FrameSequence />;
  if (mode === "3d") return <SatelliteScene />;
  return null;
}
