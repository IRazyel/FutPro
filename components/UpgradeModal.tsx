"use client";

type UpgradeReason = "add-player" | "generate-teams" | null;

type UpgradeModalProps = {
  open: boolean;
  reason: UpgradeReason;
  onClose: () => void;
  onContinueFree: () => void;
  onWantPro: () => void;
};

const freeFeatures = ["Até 8 jogadores", "Geração de times aleatórios", "Sem histórico"];
const proFeatures = [
  "Jogadores ilimitados",
  "Times equilibrados automaticamente",
  "Histórico de partidas",
  "Estatísticas de jogadores",
  "Grupos de pelada",
];

export default function UpgradeModal({
  open,
  reason,
  onClose,
  onContinueFree,
  onWantPro,
}: UpgradeModalProps) {
  if (!open) return null;

  const title =
    reason === "generate-teams"
      ? "Seu plano Free limita o elenco a 8 jogadores"
      : "Você atingiu o limite do plano Free";

  const description =
    reason === "generate-teams"
      ? "Para manter o uso gratuito, ajuste a lista para até 8 jogadores e siga com a geração simples de times."
      : "Para manter o uso gratuito, o próximo jogador só entra com ajuste no elenco ou upgrade para o Pro.";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      <button
        type="button"
        aria-label="Fechar modal"
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl animate-[futproModalIn_220ms_ease-out] overflow-hidden rounded-4xl border border-(--border) bg-(--surface-strong) shadow-2xl shadow-slate-950/60 backdrop-blur-2xl">
        <div className="border-b border-(--border) px-6 py-5 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
                Upgrade FutPro
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">{title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted)">{description}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--surface) text-foreground transition duration-200 hover:bg-white/10"
              aria-label="Fechar"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="grid gap-4 px-6 py-6 sm:px-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-(--border) bg-(--surface) p-5">
            <p className="text-sm font-semibold text-foreground">Plano Free</p>
            <ul className="mt-4 space-y-3 text-sm text-(--muted)">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-5">
            <p className="text-sm font-semibold text-foreground">Plano Pro</p>
            <ul className="mt-4 space-y-3 text-sm text-foreground opacity-85">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-(--border) px-6 py-5 sm:flex-row sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={onContinueFree}
            className="inline-flex h-12 items-center justify-center rounded-2xl border border-(--border) bg-(--surface) px-5 text-sm font-semibold text-foreground transition duration-200 hover:bg-white/10"
          >
            Continuar no Free
          </button>

          <button
            type="button"
            onClick={onWantPro}
            className="inline-flex h-12 items-center justify-center rounded-2xl bg-emerald-400 px-5 text-sm font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-300"
          >
            Quero o Pro
          </button>
        </div>
      </div>
    </div>
  );
}