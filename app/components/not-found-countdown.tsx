"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function NotFoundCountdown() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(5);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (stopped) return;
    const deadline = Date.now() + 5000;
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) {
        window.clearInterval(interval);
        router.replace("/");
      }
    }, 200);
    return () => window.clearInterval(interval);
  }, [router, stopped]);

  return (
    <div className="lost-countdown">
      <p>{stopped ? "No rush — take a look around." : <>Heading home in <strong>{seconds}</strong> seconds.</>}</p>
      {!stopped && <Button type="button" variant="link" onClick={() => setStopped(true)}>Stay here</Button>}
    </div>
  );
}
