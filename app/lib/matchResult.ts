import { apiFetch } from "./api";

export type MatchResult = {
  id: string;
  matchId: string;
  resultType: string;
  summary?: string;
  winnerTeam?: {
    name: string;
    shortName: string;
  };
  playerOfMatch?: {
    name: string;
  };
};

export async function getMatchResult(matchId: string) {
  const results = await apiFetch<MatchResult[]>(
    `/match-results?matchId=${matchId}`,
  );
  return results[0] ?? null;
}
