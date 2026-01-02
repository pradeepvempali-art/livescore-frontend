import { apiFetch } from "./api";

export type Commentary = {
  id: string;
  over: number;
  ball: number;
  runs: string;
  text: string;
};

export async function getCommentaryByMatch(matchId: string) {
  return apiFetch<Commentary[]>(
    `/commentary/match/${matchId}`
  );
}
