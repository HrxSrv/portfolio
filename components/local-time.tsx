"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

// Rendered only on the client so the server and client never disagree about the current time.
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: site.timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span className="font-mono text-[12px] font-normal text-fg-3">
      · {time} {site.timeZoneLabel}
    </span>
  );
}
