import { apiFetch } from "./api";

export type TeamPlayer = {
  id: string;
  name: string;
  role: string;
};

export type Team = {
  id: string;
  name: string;
  shortName: string;
  coach: string;
  captain: string;
  players: TeamPlayer[]; // ✅ added
};

export function getTeams() {
  return apiFetch<Team[]>("/teams");
}

export function getTeamById(id: string) {
  return apiFetch<Team>(`/teams/${id}`);
}
