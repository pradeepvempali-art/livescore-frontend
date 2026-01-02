import Link from "next/link";
import type { Player } from "../lib/players";

export default function PlayerCard({ player }: { player: Player }) {
  return (
    <Link href={`/players/${player.id}`}>
      <div className="border border-slate-800 rounded-xl p-4 hover:border-emerald-500 transition cursor-pointer bg-slate-900">
        <h3 className="text-lg font-bold text-white">{player.name}</h3>

        <p className="text-slate-400 text-sm">
          {player.role} • {player.team.shortName}
        </p>

        <div className="mt-3 text-sm text-slate-400">View profile →</div>
      </div>
    </Link>
  );
}
