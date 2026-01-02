import { apiFetch } from "./api";

export type Player = {
  id: string;
  name: string;
  role: string;
  battingStyle?: string;
  bowlingStyle?: string;
  team: {
    id: string;
    name: string;
    shortName: string;
  };
};

export async function getPlayers(): Promise<Player[]> {
  return apiFetch<Player[]>("/players");
}

export async function getPlayerById(id: string): Promise<Player> {
  return apiFetch<Player>(`/players/${id}`);
}

// ✅ NEW: get all players of a team
export async function getPlayersByTeam(teamId: string): Promise<Player[]> {
  return apiFetch<Player[]>(`/players?teamId=${teamId}`);
}
