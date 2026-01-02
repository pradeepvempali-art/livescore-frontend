import { apiFetch } from "./api";

export type MatchStatus = "UPCOMING" | "LIVE" | "COMPLETED";

export type Match = {
  id: string;
  title: string;
  venue: string;
  tournament?: string;
  status: MatchStatus;
  score: string;
  overs: string;
  runRate: number;
  teamAId: string;
  teamBId: string;
};

// Get all matches
export async function getMatches(): Promise<Match[]> {
  return apiFetch<Match[]>("/matches");
}

// Get single match
export async function getMatchById(id: string): Promise<Match> {
  return apiFetch<Match>(`/matches/${id}`);
}
