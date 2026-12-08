"use client";

import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15000);
  return () => clearInterval(id);
}

const snapshot = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function LocalTime() {
  // Server renders a placeholder; the client swaps in the real time.
  const time = useSyncExternalStore(subscribe, snapshot, () => "--:-- --");

  return (
    <span className="label flex items-center gap-3 text-white">
      <span className="pulse-dot h-2 w-2 rounded-full bg-signal" aria-hidden />
      Local time <span suppressHydrationWarning>{time}</span>
    </span>
  );
}
