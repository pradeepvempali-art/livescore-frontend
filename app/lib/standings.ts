import { apiFetch } from "./api";

export type Standing = {
  id: string;
  played: number;
  won: number;
  lost: number;
  points: number;
  team: {
    id: string;
    name: string;
    shortName: string;
  };
};

export function getStandings(): Promise<Standing[]> {
  return apiFetch<Standing[]>("/standings");
}
