"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Gamepad2,
  Sparkles,
  Shapes,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ArchiveProject } from "../lib/project-archive";
import awards from "../data/awards.json";
import { ProjectBookDialog } from "./project-book-dialog";
import { artFor, colourFor } from "./project-book-art";

const marks = [BookOpen, Code2, Gamepad2, Sparkles, Shapes];

export function ProjectLibrary({
  projects,
  initialProjectId,
  compact = false,
}: {
  projects: readonly ArchiveProject[];
  initialProjectId?: string;
  compact?: boolean;
}) {
  const sorted = [...projects].sort(
    (a, b) => (a.featuredOrder ?? 1000) - (b.featuredOrder ?? 1000),
  );
  const featured = sorted.slice(0, 16);
  const awardIds = new Set(awards.map((award) => award.projectId));
  const books = [
    ...featured,
    ...sorted.filter(
      (project) =>
        !featured.includes(project) &&
        (awardIds.has(project.id) || /hackathon/i.test(project.status ?? "")),
    ),
  ];
  const initialIndex = initialProjectId
    ? Math.max(
        0,
        books.findIndex((project) => project.id === initialProjectId),
      )
    : Math.min(7, books.length - 1);
  const [selected, setSelected] = useState(initialIndex);
  const [opened, setOpened] = useState(false);
  const [shelfRadius, setShelfRadius] = useState(22);
  const shelfRef = useRef<HTMLDivElement>(null);
  const shelfPositionRef = useRef(initialIndex);
  const shelfVelocityRef = useRef(0);
  const openRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const gestureRef = useRef<{
    x: number;
    y: number;
    start: number;
    step: number;
    dragging: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const skipAnimationRef = useRef(false);
  const wrap = (index: number) =>
    ((index % books.length) + books.length) % books.length;
  const current = books[wrap(selected)];

  useEffect(() => {
    const stage = shelfRef.current;
    if (!stage) return;
    const resize = new ResizeObserver(([entry]) => {
      setShelfRadius(Math.max(22, Math.ceil(entry.contentRect.width / 128) + 10));
    });
    resize.observe(stage);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    let accumulated = 0;
    let reset: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      accumulated +=
        delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 200 : 1);
      accumulated = Math.max(-240, Math.min(240, accumulated));
      const steps = Math.max(-4, Math.min(4, Math.trunc(accumulated / 60)));
      if (steps) {
        accumulated -= steps * 60;
        skipAnimationRef.current = Math.abs(steps) > 1;
        setSelected((value) => value + steps);
      }
      clearTimeout(reset);
      reset = setTimeout(() => {
        accumulated = 0;
      }, 180);
    };
    shelf.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      shelf.removeEventListener("wheel", onWheel);
      clearTimeout(reset);
    };
  }, []);

  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const track = shelf.querySelector<HTMLElement>(".library-shelf");
    if (!track) return;
    const moveTrack = (position: number) => {
      shelfPositionRef.current = position;
      track.style.transform = `scale(var(--shelf-scale, 1)) translate3d(${-position * 64}px, 0, 0)`;
    };
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      shelfVelocityRef.current = 0;
      moveTrack(selected);
      return;
    }
    let position = shelfPositionRef.current;
    if (skipAnimationRef.current) {
      skipAnimationRef.current = false;
      shelfVelocityRef.current = 0;
      moveTrack(selected);
      return;
    }
    let velocity = shelfVelocityRef.current;
    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      const dt = Math.min((time - (last || time)) / 1000, 0.032);
      last = time;
      velocity += ((selected - position) * 170 - velocity * 22) * dt;
      shelfVelocityRef.current = velocity;
      position += velocity * dt;
      moveTrack(position);
      if (Math.abs(selected - position) > 0.001 || Math.abs(velocity) > 0.001)
        frame = requestAnimationFrame(tick);
      else {
        shelfVelocityRef.current = 0;
        moveTrack(selected);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  if (!current) return null;
  const select = (index: number) => {
    skipAnimationRef.current = false;
    setSelected(index);
  };
  const openBook = () => {
    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setOpened(true);
  };

  return (
    <section
      className={`project-library${compact ? " home-library" : ""}${opened ? " is-open" : ""}`}
      aria-labelledby="library-heading"
    >
      <div className="library-top">
        <div>
          <h2 id="library-heading">Pick a project.</h2>
        </div>
      </div>
      <div
        className="library-stage"
        ref={shelfRef}
        style={{ "--shelf-position": initialIndex } as React.CSSProperties}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          const bookWidth =
            event.currentTarget
              .querySelector<HTMLElement>(".library-book")
              ?.getBoundingClientRect().width ?? 56;
          const scale = Math.max(1, bookWidth / 56);
          gestureRef.current = {
            x: event.clientX,
            y: event.clientY,
            start: selected,
            step: 64 * scale,
            dragging: false,
          };
        }}
        onPointerMove={(event) => {
          const gesture = gestureRef.current;
          if (!gesture) return;
          const dx = event.clientX - gesture.x;
          const dy = event.clientY - gesture.y;
          if (
            !gesture.dragging &&
            Math.abs(dx) > 8 &&
            Math.abs(dx) > Math.abs(dy)
          ) {
            gesture.dragging = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          if (gesture.dragging) {
            suppressClickRef.current = true;
            setSelected(gesture.start - Math.round(dx / gesture.step));
          }
        }}
        onPointerUp={() => {
          gestureRef.current = null;
          setTimeout(() => {
            suppressClickRef.current = false;
          }, 0);
        }}
        onPointerCancel={() => {
          gestureRef.current = null;
          suppressClickRef.current = false;
        }}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
          }
        }}
      >
        <div
          className="library-shelf"
          role="group"
          aria-label="Project books. Use left and right arrow keys to choose a book, then press Enter or Space to open it."
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              const next = selected + (event.key === "ArrowRight" ? 1 : -1);
              const group = event.currentTarget;
              select(next);
              requestAnimationFrame(() =>
                group
                  .querySelector<HTMLButtonElement>(
                    `[data-book-index="${next}"]`,
                  )
                  ?.focus(),
              );
            }
          }}
        >
          {Array.from({ length: shelfRadius * 2 + 1 }, (_, slot) => selected + slot - shelfRadius).map(
            (index) => {
              const book = books[wrap(index)];
              const Icon = marks[wrap(index) % marks.length];
              return (
                <Button
                  key={index}
                  data-book-index={index}
                  type="button"
                  variant="ghost"
                  tabIndex={selected === index ? 0 : -1}
                  aria-hidden={selected !== index}
                  className={`library-book library-colour-${colourFor(book)} library-art-${artFor(book)}${selected === index ? " is-selected" : ""}`}
                  style={
                    {
                      "--book-index": index,
                      "--book-offset":
                        index < selected
                          ? "-85px"
                          : index > selected
                            ? "85px"
                            : "0px",
                      "--spine-size": book.name.length > 22 ? "12px" : "15px",
                      "--cover-size": book.name.length > 22 ? "16px" : "19px",
                    } as React.CSSProperties
                  }
                  aria-label={
                    selected === index
                      ? `Open ${book.name}, ${book.year ?? "undated"}`
                      : book.name
                  }
                  onClick={() => {
                    if (selected === index) openBook();
                    else select(index);
                  }}
                >
                  <span className="library-book-box" aria-hidden="true">
                    <span className="library-spine">
                      <span className="library-spine-art">
                        <Icon />
                      </span>
                      <span>{book.name}</span>
                      <small>{book.year ?? "—"}</small>
                    </span>
                    {Math.abs(selected - index) <= 4 && (
                      <span className="library-board">
                        <span className="library-cover-kicker">
                          A PROJECT BY SOH HONG YU
                        </span>
                        <strong>{book.name}</strong>
                        <span className="library-cover-art" />
                        <small>{book.year ?? "UNDATED"} / PROJECT NOTES</small>
                      </span>
                    )}
                  </span>
                </Button>
              );
            },
          )}
        </div>
      </div>
      <p className="library-scroll-hint">
        SCROLL OR DRAG TO EXPLORE / SELECT THE OPEN BOOK TO READ
      </p>
      <div className="library-controls">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous project"
          onClick={() => select(selected - 1)}
        >
          <ArrowLeft />
        </Button>
        <div className="library-caption" aria-live="polite">
          {books.map((book, index) => (
            <div
              key={book.id}
              className={`library-caption-entry${index === wrap(selected) ? " is-active" : ""}`}
              aria-hidden={index !== wrap(selected)}
            >
              <h3>{book.name}</h3>
              <p>{book.description}</p>
              <span>
                {book.year ?? "Undated"} / {index + 1} OF {books.length}
              </span>
            </div>
          ))}
        </div>
        <Button
          ref={openRef}
          className="library-accessible-open"
          onClick={openBook}
        >
          Open {current.name} <ArrowUpRight />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next project"
          onClick={() => select(selected + 1)}
        >
          <ArrowRight />
        </Button>
      </div>
      <ProjectBookDialog
        project={opened ? current : null}
        onClose={() => setOpened(false)}
        returnFocus={() => {
          if (openerRef.current?.isConnected) openerRef.current.focus();
          else
            shelfRef.current
              ?.querySelector<HTMLButtonElement>(
                `[data-book-index="${selected}"]`,
              )
              ?.focus();
        }}
      />
    </section>
  );
}
