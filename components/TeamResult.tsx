"use client";

type TeamResultProps = {
  teams: string[][];
};

function TeamCard({ title, players, accent }: { title: string; players: string[]; accent: string }) {
  return (
    <article className="rounded-3xl border border-(--border) bg-(--surface) p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <span className={`h-2.5 w-2.5 rounded-full ${accent}`} />
      </div>

      <div className="mt-4 space-y-3">
        {players.length === 0 ? (
          <p className="text-sm text-(--muted)">Aguardando jogadores suficientes para montar o time.</p>
        ) : (
          players.map((player, index) => (
            <div
              key={`${title}-${player}-${index}`}
              className="flex items-center justify-between rounded-2xl border border-(--border) bg-(--surface-strong) px-4 py-3 text-sm text-foreground"
            >
              <span>{player}</span>
              <span className="text-xs text-(--muted)">#{index + 1}</span>
            </div>
          ))
        )}
      </div>
    </article>
  );
}

export default function TeamResult({ teams }: TeamResultProps) {
  const hasTeams = teams.length > 0;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Times gerados</h2>
          <p className="mt-1 text-sm text-(--muted)">
            Shuffle aleatório com divisão alternada entre Time A e Time B.
          </p>
        </div>
      </div>

      {hasTeams ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <TeamCard title="Time A" players={teams[0] ?? []} accent="bg-emerald-400" />
          <TeamCard title="Time B" players={teams[1] ?? []} accent="bg-sky-400" />
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-(--border) bg-(--surface) p-8 text-center text-sm text-(--muted) backdrop-blur-xl">
          Adicione jogadores e clique em Gerar Times para visualizar o resultado.
        </div>
      )}
    </section>
  );
}