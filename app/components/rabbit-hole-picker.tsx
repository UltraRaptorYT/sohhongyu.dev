"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
const rabbitHoles = [
  { id: "cursortag", name: "Cursor Tag" },
  { id: "airmouse", name: "AirMouse" },
  { id: "overcooked", name: "Overcooked IRL" },
  { id: "greed-game", name: "The Greed Game" },
  { id: "path-of-xuanzang", name: "Path of Xuanzang" },
  { id: "shape-up", name: "Shape Up!" },
];

export function RabbitHolePicker() {
  const pathname = usePathname();
  const [openedProject, setOpenedProject] = useState<(typeof rabbitHoles)[number] | null>(null);

  function surpriseMe() {
    const currentId = pathname.split("/").at(-1);
    const available = rabbitHoles.filter((project) => project.id !== currentId);
    setOpenedProject(available[Math.floor(Math.random() * available.length)] ?? null);
  }

  return (
    <section className={`rabbit-hole-picker paper-note${openedProject ? " is-open" : ""}`} aria-label="Discover a project">
      <span className="paper-tape rabbit-tape" aria-hidden="true" />
      <div className="gift-illustration" aria-hidden="true"><span className="gift-lid" /><span className="gift-box" /><span className="gift-ribbon" /></div>
      <div className="rabbit-hole-copy" aria-live="polite">
        <span className="rabbit-hole-label">ONE LAST RABBIT HOLE</span>
        {openedProject ? <><p className="rabbit-hole-result">Inside the box: <strong>{openedProject.name}</strong></p><Link className="gift-project-link" href={`/projects?project=${openedProject.id}`}>Take a look <span aria-hidden="true">↗</span></Link></> : <p className="rabbit-hole-result">A small surprise from the project drawer.</p>}
      </div>
      <Button className="gift-button" type="button" onClick={surpriseMe} aria-label={openedProject ? "Open another random project" : "Open a random project gift"}>
        {openedProject ? "Another one" : "Open a project"} <span aria-hidden="true">↗</span>
      </Button>
    </section>
  );
}
