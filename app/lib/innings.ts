import { apiFetch } from "./api";

export type Innings = {
  id: string;
  matchId: string;
  teamId: string;
  inningsNumber: number;
  runs: number;
  wickets: number;
  overs: number;
  team: {
    name: string;
    shortName: string;
  };
};

export async function getInningsByMatch(matchId: string) {
  return apiFetch<Innings[]>(`/innings/match/${matchId}`);
}
