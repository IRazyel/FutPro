"use client";

type ThemeToggleProps = {
  theme: "dark" | "light";
  onToggle: () => void;
};

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === "dark";
  const nextIcon = isDark ? "☀️" : "🌙";

  return (
    <button
      type="button"
      onClick={onToggle}
      className="group relative inline-flex h-11 w-20 items-center rounded-full border border-(--border) bg-[color:var(--surface-strong)] px-1 shadow-lg shadow-slate-950/20 backdrop-blur transition duration-200 hover:-translate-y-0.5"
      aria-label={isDark ? "Ativar light mode" : "Ativar dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      aria-pressed={theme === "light"}
    >
      <span
        className={[
          "inline-flex h-9 w-9 items-center justify-center rounded-full bg-background text-sm shadow-md shadow-slate-950/25 transition-all duration-300 ease-out",
          isDark ? "translate-x-0" : "translate-x-9",
        ].join(" ")}
      >
        <span className="transition duration-200 group-hover:scale-110">{nextIcon}</span>
      </span>
    </button>
  );
}