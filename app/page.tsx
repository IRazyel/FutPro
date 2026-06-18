"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import Header from "@/components/Header";
import PlayerInput from "@/components/PlayerInput";
import PlayerList from "@/components/PlayerList";
import UpgradeModal from "@/components/UpgradeModal";
import TeamResult from "@/components/TeamResult";

type ThemeMode = "dark" | "light";
type UpgradeReason = "add-player" | "generate-teams" | null;

const FREE_PLAYER_LIMIT = 8;

export default function Home() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [players, setPlayers] = useState<string[]>([]);
  const [teams, setTeams] = useState<string[][]>([]);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeReason, setUpgradeReason] = useState<UpgradeReason>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("futpro-theme", theme);
  }, [theme]);

  function openUpgradeModal(reason: UpgradeReason) {
    setUpgradeReason(reason);
    setUpgradeOpen(true);
  }

  function handleAddPlayer() {
    const playerName = name.trim();

    if (!playerName) return;

    if (players.length >= FREE_PLAYER_LIMIT) {
      openUpgradeModal("add-player");
      return;
    }

    setPlayers((currentPlayers) => [...currentPlayers, playerName]);
    setTeams([]);
    setName("");
  }

  function shufflePlayers(playerList: string[]) {
    const shuffledPlayers = [...playerList];

    for (let index = shuffledPlayers.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffledPlayers[index], shuffledPlayers[randomIndex]] = [
        shuffledPlayers[randomIndex],
        shuffledPlayers[index],
      ];
    }

    return shuffledPlayers;
  }

  function handleGenerateTeams() {
    if (players.length > FREE_PLAYER_LIMIT) {
      openUpgradeModal("generate-teams");
      return;
    }

    const shuffledPlayers = shufflePlayers(players);

    const teamA: string[] = [];
    const teamB: string[] = [];

    shuffledPlayers.forEach((player, index) => {
      if (index % 2 === 0) {
        teamA.push(player);
        return;
      }

      teamB.push(player);
    });

    setTeams([teamA, teamB]);
  }

  function handleContinueFree() {
    const limitedPlayers = players.slice(0, FREE_PLAYER_LIMIT);

    setUpgradeOpen(false);

    if (upgradeReason === "generate-teams") {
      if (limitedPlayers.length !== players.length) {
        setPlayers(limitedPlayers);
      }

      setTeams(generateTeamsFromPlayers(limitedPlayers));
    }

    setUpgradeReason(null);
  }

  function handleWantPro() {
    setUpgradeOpen(false);
    setUpgradeReason(null);
  }

  function generateTeamsFromPlayers(playerList: string[]) {
    const shuffledPlayers = shufflePlayers(playerList);

    const teamA: string[] = [];
    const teamB: string[] = [];

    shuffledPlayers.forEach((player, index) => {
      if (index % 2 === 0) {
        teamA.push(player);
        return;
      }

      teamB.push(player);
    });

    return [teamA, teamB];
  }

  return (
    <div className="relative min-h-screen overflow-hidden text-foreground">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/Images/campo.webp"
          alt="Campo de futebol"
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover blur-[2px]"
        />
        <div
          className={
            theme === "dark"
              ? "absolute inset-0 bg-slate-950/70"
              : "absolute inset-0 bg-slate-950/40"
          }
        />
        <div className="absolute inset-0 bg-linear-to-b from-slate-950/35 via-slate-950/45 to-slate-950/70" />
      </div>

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_28%),linear-gradient(180deg,rgba(3,7,18,0.10),rgba(3,7,18,0.35))]" />

      <div className="relative z-10 min-h-screen">
        <Header
          theme={theme}
          onToggleTheme={() => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))}
          menuOpen={menuOpen}
          onMenuOpenChange={setMenuOpen}
        />

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="space-y-6">
              <div className="rounded-3xl border border-(--border) bg-(--surface) p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
                <div
                  className={
                    theme === "dark"
                      ? "mb-5 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-100"
                      : "mb-5 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/8 px-3 py-1 text-xs font-medium text-emerald-700"
                  }
                >
                  MVP de gestão de peladas com times automáticos
                </div>

                <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Crie jogadores, gere times equilibrados e prepare a próxima partida em segundos.
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-6 text-(--muted) sm:text-base">
                  FutPro organiza sua pelada com uma interface SaaS moderna, tema global e uma experiência pensada para demo com usuários reais.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Sem backend", "Tudo em estado local para validar o MVP."],
                  ["Times aleatórios", "Shuffle justo com divisão alternada."],
                  ["Tema global", "Dark mode padrão com troca instantânea."],
                  ["Grupos e avaliações", "Arquitetura pronta para evoluir para Pro."],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="rounded-3xl border border-(--border) bg-(--surface) p-5 text-foreground shadow-xl shadow-slate-950/20 backdrop-blur-xl"
                  >
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-(--muted)">{description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-(--border) bg-(--surface) p-5 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-6">
              <PlayerInput
                name={name}
                onNameChange={setName}
                onAddPlayer={handleAddPlayer}
              />

              <div className="mt-6 space-y-4">
                <PlayerList players={players} />

                <button
                  type="button"
                  onClick={handleGenerateTeams}
                  disabled={players.length < 2}
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Gerar Times
                </button>
              </div>
            </div>
          </section>

          <TeamResult teams={teams} />
        </main>

        <UpgradeModal
          open={upgradeOpen}
          reason={upgradeReason}
          onClose={() => {
            setUpgradeOpen(false);
            setUpgradeReason(null);
          }}
          onContinueFree={handleContinueFree}
          onWantPro={handleWantPro}
        />
      </div>
    </div>
  );
}