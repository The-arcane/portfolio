import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ra_theme";

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.classList.toggle("light", isLight);
  document.documentElement.classList.toggle("dark", !isLight);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isLight ? "#f7f6f2" : "#050505");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent("ra-theme-change", { detail: theme }));
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const onThemeChange = (e) => {
      if (e.detail === "light" || e.detail === "dark") setTheme(e.detail);
    };
    window.addEventListener("ra-theme-change", onThemeChange);
    return () => window.removeEventListener("ra-theme-change", onThemeChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  }, [theme]);

  return { theme, isLight: theme === "light", toggleTheme };
}
