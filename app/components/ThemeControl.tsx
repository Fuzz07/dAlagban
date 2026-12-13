"use client";

import { useEffect, useState, type ChangeEvent } from "react";

type ThemePreference = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "portfolio-theme";

export default function ThemeControl() {
  const [theme, setTheme] = useState<ThemePreference>("system");

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
        setTheme(savedTheme);
      }
    } catch (error) {
      console.error("Unable to read the saved color theme.", error);
    }
  }, []);

  const handleThemeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    if (value !== "light" && value !== "dark" && value !== "system") return;

    const nextTheme: ThemePreference = value;
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.error("Unable to save the selected color theme.", error);
    }
  };

  return (
    <div className="theme-control">
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
        width="16"
      >
        {theme === "light" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </>
        ) : theme === "dark" ? (
          <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
        ) : (
          <>
            <rect height="14" rx="2" width="18" x="3" y="4" />
            <path d="M8 21h8m-4-3v3" />
          </>
        )}
      </svg>
      <label className="sr-only" htmlFor="theme-select">
        Color theme
      </label>
      <select
        id="theme-select"
        onChange={handleThemeChange}
        value={theme}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <svg
        aria-hidden="true"
        className="theme-control-chevron"
        fill="none"
        height="12"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="12"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
