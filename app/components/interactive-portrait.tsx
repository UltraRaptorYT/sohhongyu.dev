"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { InkRays, TapeAccent } from "./paper-details";

export function InteractivePortrait() {
  const clickReset = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [reacting, setReacting] = useState(false);

  useEffect(() => () => {
    if (clickReset.current) clearTimeout(clickReset.current);
  }, []);

  function react() {
    if (clickReset.current) clearTimeout(clickReset.current);
    setReacting(true);
    clickReset.current = setTimeout(() => setReacting(false), 850);
  }

  return (
    <figure className="mascot-collage">
      <div className="collage-papers" aria-hidden="true">
        <span className="collage-scrap collage-red" />
        <span className="collage-scrap collage-halftone" />
        <span className="collage-scrap collage-graph" />
        <span className="collage-scrap collage-ruled" />
        <span className="collage-holes" />
        <TapeAccent className="collage-tape-top" />
        <TapeAccent className="collage-tape-bottom" />
        <svg className="collage-postmark" viewBox="0 0 160 90" fill="none">
          <circle cx="43" cy="45" r="33" /><circle cx="43" cy="45" r="26" />
          <path d="M67 31c31-17 49 4 89-14M72 42c24-14 50 4 85-13M72 53c24-14 50 4 85-13M67 65c26-14 57 3 87-12" />
        </svg>
        <svg className="collage-arrow" viewBox="0 0 95 69" fill="none">
          <path d="M90 10C63-9 31 9 12 58m-2-23 1 26 24-10" />
        </svg>
        <svg className="collage-checks" viewBox="0 0 45 105" fill="none">
          <path d="M5 10h24v22H7zM10 17l7 8L36 4M5 44h24v22H7zM10 51l7 8 19-21M5 78h24v22H7zM10 85l7 8 19-21" />
        </svg>
        <span className="collage-memo">what if…?</span>
        <svg className="collage-bulb" viewBox="0 0 64 75" fill="none">
          <path d="M24 54c0-11-11-14-11-27a20 20 0 0 1 40 0c0 12-11 16-12 27zm0 3h17l-3 10H27zm7-4-3-22 6 5 6-5-4 22M3 20l6 2M58 19l5-3M32 1v5M11 6l4 5M53 4l-3 6" />
        </svg>
        <InkRays className="collage-rays" />
      </div>
      <Button type="button" variant="ghost" className="mascot-sticker" data-reacting={reacting} aria-label="Make UltraRaptor react" onClick={react}>
        <Image src="/mascot-collage.webp" alt="" width={1254} height={1254} sizes="(max-width: 700px) 78vw, (max-width: 1350px) 36vw, 485px" preload />
      </Button>
      <figcaption className="collage-caption">UltraRaptor <span aria-hidden="true">↗</span></figcaption>
    </figure>
  );
}
