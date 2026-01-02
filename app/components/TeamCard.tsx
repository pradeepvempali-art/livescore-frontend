import type { Team } from "../lib/team";
import Link from "next/link";

export default function TeamCard({ team }: { team: Team }) {
  return (
    <Link href={`/teams/${team.id}`}>
      <div className="border rounded-xl p-4 hover:border-emerald-500 cursor-pointer">
        <h3 className="text-xl font-bold">{team.name}</h3>
        <p className="text-slate-400">{team.shortName}</p>
        <p className="text-sm">Coach: {team.coach}</p>
        <p className="text-sm">Captain: {team.captain}</p>
      </div>
    </Link>
  );
}
