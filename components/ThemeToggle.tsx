"use client";

type ThemeToggleProps = {
  theme: "dark" | "light";
  onToggle: () => void;
};

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-(--border) bg-(--surface-strong) text-lg text-foreground shadow-lg shadow-slate-950/20 backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-(--surface)"
      aria-label={isDark ? "Ativar light mode" : "Ativar dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? "🌙" : "☀️"}
    </button>
  );
}