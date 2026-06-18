"use client";

type PlayerInputProps = {
  name: string;
  onNameChange: (value: string) => void;
  onAddPlayer: () => void;
};

export default function PlayerInput({
  name,
  onNameChange,
  onAddPlayer,
}: PlayerInputProps) {
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        onAddPlayer();
      }}
    >
      <div className="space-y-2">
        <label htmlFor="player-name" className="text-sm font-medium text-foreground">
          Adicionar jogador
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="player-name"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Digite apenas o nome"
            className="h-12 flex-1 rounded-2xl border border-(--border) bg-(--surface-strong) px-4 text-sm text-foreground placeholder:text-(--muted) outline-none transition duration-200 focus:border-emerald-400/70 focus:bg-(--surface)"
          />

          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center rounded-2xl bg-foreground px-5 text-sm font-semibold text-background transition duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            Adicionar
          </button>
        </div>
      </div>
    </form>
  );
}