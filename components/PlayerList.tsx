"use client";

type PlayerListProps = {
  players: string[];
};

export default function PlayerList({ players }: PlayerListProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-(--muted)">
          Jogadores
        </h2>
        <span className="rounded-full border border-(--border) bg-(--surface-strong) px-3 py-1 text-xs text-foreground">
          {players.length} adicionados
        </span>
      </div>

      <div className="min-h-24 rounded-3xl border border-(--border) bg-(--surface-strong) p-3 backdrop-blur-sm">
        {players.length === 0 ? (
          <p className="px-2 py-7 text-center text-sm text-(--muted)">
            Nenhum jogador adicionado ainda.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {players.map((player, index) => (
              <li
                key={`${player}-${index}`}
                className="rounded-full border border-(--border) bg-(--surface) px-4 py-2 text-sm text-foreground shadow-md shadow-slate-950/10"
              >
                {player}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}