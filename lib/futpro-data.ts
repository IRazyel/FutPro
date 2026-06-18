export type PlayerRating = {
  creation: number;
  pass: number;
  finishing: number;
  marking: number;
  fitness: number;
};

export type GroupHistoryItem = {
  id: string;
  date: string;
  summary: string;
};

export type GroupPlayer = {
  name: string;
  ratings: PlayerRating;
};

export type FutProGroup = {
  id: string;
  name: string;
  players: GroupPlayer[];
  history: GroupHistoryItem[];
};

export const futProGroups: FutProGroup[] = [
  {
    id: "futsal-sabado",
    name: "Futsal sábado",
    players: [
      {
        name: "Bruno",
        ratings: { creation: 4, pass: 5, finishing: 3, marking: 4, fitness: 5 },
      },
      {
        name: "Carlos",
        ratings: { creation: 3, pass: 4, finishing: 4, marking: 2, fitness: 4 },
      },
      {
        name: "Diego",
        ratings: { creation: 5, pass: 4, finishing: 5, marking: 3, fitness: 4 },
      },
      {
        name: "Felipe",
        ratings: { creation: 2, pass: 3, finishing: 4, marking: 5, fitness: 3 },
      },
    ],
    history: [
      { id: "h1", date: "12 Jun", summary: "Time A venceu por 3x2 com virada no fim." },
      { id: "h2", date: "05 Jun", summary: "Jogo equilibrado, empate em 1x1." },
    ],
  },
  {
    id: "society-quinta",
    name: "Society quinta",
    players: [
      {
        name: "Gabriel",
        ratings: { creation: 4, pass: 3, finishing: 4, marking: 4, fitness: 4 },
      },
      {
        name: "Henrique",
        ratings: { creation: 3, pass: 5, finishing: 2, marking: 4, fitness: 5 },
      },
      {
        name: "Iago",
        ratings: { creation: 5, pass: 4, finishing: 4, marking: 2, fitness: 4 },
      },
      {
        name: "João",
        ratings: { creation: 2, pass: 2, finishing: 5, marking: 3, fitness: 3 },
      },
    ],
    history: [
      { id: "h3", date: "13 Jun", summary: "Jogo decidido nos pênaltis após 2x2." },
      { id: "h4", date: "06 Jun", summary: "Pressão alta e vitória por 4x1." },
    ],
  },
  {
    id: "pelada-domingo",
    name: "Pelada domingo",
    players: [
      {
        name: "Lucas",
        ratings: { creation: 3, pass: 4, finishing: 3, marking: 5, fitness: 4 },
      },
      {
        name: "Marcos",
        ratings: { creation: 4, pass: 2, finishing: 4, marking: 4, fitness: 5 },
      },
      {
        name: "Nicolas",
        ratings: { creation: 5, pass: 5, finishing: 3, marking: 3, fitness: 4 },
      },
      {
        name: "Otavio",
        ratings: { creation: 2, pass: 3, finishing: 5, marking: 2, fitness: 3 },
      },
    ],
    history: [
      { id: "h5", date: "14 Jun", summary: "Domingo de chuva e jogo truncado, 0x0." },
      { id: "h6", date: "07 Jun", summary: "Ataque encaixado e 5x3 com muitos gols." },
    ],
  },
];

export function getRatingLabel(value: number) {
  return Array.from({ length: 5 }, (_, index) => (index < value ? "★" : "☆")).join("");
}