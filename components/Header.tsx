"use client";

import Link from "next/link";

import ThemeToggle from "@/components/ThemeToggle";

type HeaderProps = {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
};

const menuItems = [
  { label: "Meus grupos", href: "/grupos" },
  { label: "Avaliações", href: "/avaliacoes" },
  { label: "Login", href: "#" },
  { label: "Configurações", href: "#" },
];

export default function Header({
  theme,
  onToggleTheme,
  menuOpen,
  onMenuOpenChange,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-(--border) bg-(--surface) backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface-strong) px-4 py-2 text-sm font-semibold text-foreground shadow-lg shadow-slate-950/20 backdrop-blur transition duration-200 hover:bg-(--surface)"
        >
          <span className="text-base">⚽</span>
          <span>FutPro</span>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-(--muted) transition duration-200 hover:bg-(--surface-strong) hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => onMenuOpenChange(!menuOpen)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xl text-white shadow-lg shadow-slate-950/20 backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/15 md:hidden"
            aria-label="Abrir menu"
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-(--border) bg-(--surface-strong) px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-2xl border border-(--border) bg-(--surface-strong) px-4 py-3 text-sm text-foreground transition duration-200 hover:bg-(--surface)"
                onClick={() => onMenuOpenChange(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}