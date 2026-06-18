"use client";

import { useEffect } from "react";

export default function ThemeBootstrap() {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("futpro-theme");
    const theme = savedTheme === "light" ? "light" : "dark";

    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, []);

  return null;
}