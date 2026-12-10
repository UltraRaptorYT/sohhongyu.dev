"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { archiveProjects } from "../lib/project-archive";
import { Dialog } from "./dialog";
import { Icon } from "./icons";

type Command = { label: string; hint: string; href: string; group: string; year: number | null };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const commands = useMemo<Command[]>(() => [
    ...archiveProjects.map((project) => ({
      label: project.name,
      hint: project.description,
      href: `/projects?project=${project.id}`,
      group: "Projects",
      year: project.year,
    })),
  ], []);
  const groups = ["Projects"];
  const results = groups.flatMap((group) => commands.filter((command) =>
    command.group === group && `${command.label} ${command.hint}`.toLowerCase().includes(query.trim().toLowerCase()),
  ));

  useEffect(() => {
    if (open && document.activeElement === input.current) {
      document.getElementById(`command-${selected}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [open, selected]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if (!typing && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setSelected(0);
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function activate(command: Command) {
    setOpen(false);
    router.push(command.href);
  }

  return (
    <>
      <Button
        className="search-trigger"
        variant="outline"
        type="button"
        onClick={() => { setQuery(""); setSelected(0); setOpen(true); }}
        aria-label="Search projects"
        aria-keyshortcuts="Meta+k Control+k"
      >
        <Icon name="search" />
        <span>Search</span>
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        labelledBy="command-title"
        className="command-dialog"
      >
        <div className="command-notebook-heading" aria-hidden="true">
          <span>FROM THE PROJECT DRAWER</span>
          <strong>Project index<span>.</span></strong>
        </div>
        <div className="command-input-wrap">
          <Icon name="search" />
          <label className="sr-only" id="command-title" htmlFor="command-search">Search projects</label>
          <input
            ref={input}
            id="command-search"
            placeholder="Find a project..."
            value={query}
            onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
            autoComplete="off"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-results"
            aria-activedescendant={results.length ? `command-${selected}` : undefined}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                setSelected((value) => results.length
                  ? (value + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length
                  : 0);
              } else if (event.key === "Enter" && results[selected]) {
                event.preventDefault();
                activate(results[selected]);
              }
            }}
          />
          <button className="escape-key" type="button" onClick={() => setOpen(false)} aria-label="Close search">esc</button>
        </div>
        <div role="listbox" id="command-results" aria-label="Projects" className="command-results">
          {groups.map((group) => {
            const groupResults = results.filter((command) => command.group === group);
            if (!groupResults.length) return null;
            return <div className="command-option-group" role="group" aria-label={group} key={group}>
              <p className="command-group">{group}</p>
              {groupResults.map((command) => {
                const index = results.indexOf(command);
                return <button
                  type="button"
                  id={`command-${index}`}
                  role="option"
                  aria-selected={selected === index}
                  onMouseMove={() => setSelected(index)}
                  onClick={() => activate(command)}
                  key={command.href}
                >
                  <span>{command.label}<small>{command.hint}</small></span>
                  <span className="command-enter">{command.year ?? ""} <span aria-hidden="true">↗</span></span>
                </button>;
              })}
            </div>;
          })}
        </div>
        {!results.length && <p className="command-empty">No projects found. Try another name or idea.</p>}
        <div className="command-footer"><span>↑ ↓ to navigate</span><span>↵ to open</span><span>esc to close</span></div>
      </Dialog>
    </>
  );
}
