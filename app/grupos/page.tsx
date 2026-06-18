import type { Metadata } from "next";
import Link from "next/link";

import { futProGroups } from "@/lib/futpro-data";

export const metadata: Metadata = {
  title: "FutPro | Meus Grupos",
};

export default function GruposPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="rounded-3xl border border-(--border) bg-(--surface) p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
            Estrutura Futuro Pro
          </p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">Meus Grupos</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted)">
                Cada grupo concentra jogadores, histórico e avaliações para permitir ranking e balanceamento no Pro.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-2xl border border-(--border) bg-(--surface-strong) px-4 text-sm font-semibold text-foreground transition duration-200 hover:bg-(--surface)"
            >
              Voltar ao MVP
            </Link>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {futProGroups.map((group) => (
            <article
              key={group.id}
              className="rounded-3xl border border-(--border) bg-(--surface) p-5 shadow-xl shadow-slate-950/20 backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{group.name}</h2>
                  <p className="mt-1 text-sm text-(--muted)">{group.players.length} jogadores cadastrados</p>
                </div>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  Grupo
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--muted)">Jogadores</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.players.map((player) => (
                      <span
                        key={player.name}
                        className="rounded-full border border-(--border) bg-(--surface-strong) px-3 py-1 text-sm text-foreground"
                      >
                        {player.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--muted)">Histórico</p>
                  <ul className="mt-2 space-y-2 text-sm text-(--muted)">
                    {group.history.map((item) => (
                      <li key={item.id} className="rounded-2xl border border-(--border) bg-(--surface-strong) p-3">
                        <span className="font-semibold text-foreground">{item.date}</span> {item.summary}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}