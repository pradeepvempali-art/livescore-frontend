import { apiFetch } from "./api";

export type PlayerStats = {
  id: string;
  runs: number;
  ballsFaced: number;
  fours: number;
  sixes: number;
  overs?: number | null;
  runsConceded?: number | null;
  wickets: number;

  player: {
    id: string;
    name: string;
  };

  match?: {
    id: string;
    title?: string;
  };

  innings?: {
    id: string;
    inningsNumber: number;
  };
};

export function getPlayerStatsByMatch(matchId: string) {
  return apiFetch<PlayerStats[]>(
    `/player-stats/match/${matchId}`
  );
}

export function getPlayerStatsByPlayer(playerId: string) {
  return apiFetch<PlayerStats[]>(
    `/player-stats/player/${playerId}`
  );
}
