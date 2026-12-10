"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => "light");

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#1c1b19" : "#f8eedc");
    try {
      localStorage.setItem("site-theme", next);
    } catch {
      // The active page still changes theme when browser storage is unavailable.
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
        {theme === "light" ? (
          <path d="M16.4 12.9A7 7 0 0 1 7.1 3.6 7 7 0 1 0 16.4 12.9Z" />
        ) : (
          <>
            <circle cx="10" cy="10" r="3.2" />
            <path d="M10 1.5v2M10 16.5v2M18.5 10h-2M3.5 10h-2m14.5-6-1.4 1.4m-9.2 9.2L4 16m12 0-1.4-1.4M4 4l1.4 1.4" />
          </>
        )}
      </svg>
      <span>{theme === "light" ? "Dark" : "Light"}</span>
    </button>
  );
}
