"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => setTheme(document.documentElement.dataset.theme || "dark"), []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("declic:theme", next); } catch { /* ignoré */ }
    setTheme(next);
  };
  return (
    <button className="ib" onClick={toggle} aria-label="Changer de thème">
      <Icon n={theme === "dark" ? "sun" : "moon"} />
    </button>
  );
}
