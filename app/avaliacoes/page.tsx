import type { Metadata } from "next";
import Link from "next/link";

import { futProGroups, getRatingLabel } from "@/lib/futpro-data";

export const metadata: Metadata = {
  title: "FutPro | Avaliações",
};

const ratingFields = [
  ["creation", "Criação"],
  ["pass", "Passe"],
  ["finishing", "Finalização"],
  ["marking", "Marcação"],
  ["fitness", "Condicionamento"],
] as const;

export default function AvaliacoesPage() {
  const players = futProGroups.flatMap((group) =>
    group.players.map((player) => ({
      groupName: group.name,
      name: player.name,
      ratings: player.ratings,
    })),
  );

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="rounded-3xl border border-(--border) bg-(--surface) p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
            Ranking interno Pro
          </p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">Avaliações</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted)">
                Painel de atributos por jogador para suportar ranking interno e balanceamento automático no futuro.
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

        <div className="grid gap-4 lg:grid-cols-2">
          {players.map((player) => (
            <article
              key={`${player.groupName}-${player.name}`}
              className="rounded-3xl border border-(--border) bg-(--surface) p-5 shadow-xl shadow-slate-950/20 backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--muted)">{player.groupName}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-foreground">{player.name}</h2>
                </div>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  Pro
                </span>
              </div>

              <div className="mt-5 grid gap-3">
                {ratingFields.map(([field, label]) => (
                  <div
                    key={field}
                    className="flex items-center justify-between rounded-2xl border border-(--border) bg-(--surface-strong) px-4 py-3"
                  >
                    <span className="text-sm font-medium text-foreground">{label}</span>
                    <span className="text-sm tracking-[0.2em] text-emerald-300">
                      {getRatingLabel(player.ratings[field])}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}