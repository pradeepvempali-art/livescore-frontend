import { apiFetch } from "./api";

export type RankingType = "ODI" | "T20" | "TEST";

export type Ranking = {
  id: string;
  type: RankingType;
  rating: number;
  team: {
    id: string;
    name: string;
    shortName: string;
  };
};

export function getRankings(type?: RankingType): Promise<Ranking[]> {
  const query = type ? `?type=${type}` : "";
  return apiFetch<Ranking[]>(`/rankings${query}`);
}
