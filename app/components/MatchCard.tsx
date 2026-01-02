import Link from "next/link";
import type { Match } from "../lib/matches";

type Props = {
  match: Match;
};

export default function MatchCard({ match }: Props) {
  return (
    <Link href={`/matches/${match.id}`}>
      <div className="border border-slate-800 rounded-xl p-4 hover:border-emerald-500 transition cursor-pointer bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-white">{match.title}</h3>

          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${
              match.status === "LIVE"
                ? "bg-red-500/20 text-red-400"
                : match.status === "COMPLETED"
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-yellow-500/20 text-yellow-400"
            }`}
          >
            {match.status}
          </span>
        </div>

        {/* Venue */}
        <p className="text-sm text-slate-400 mb-3">{match.venue}</p>

        {/* Score */}
        {match.status !== "UPCOMING" ? (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xl font-bold text-white">{match.score}</p>
              <p className="text-xs text-slate-400">Overs: {match.overs}</p>
            </div>

            <div className="text-right">
              <p className="text-sm text-slate-300">RR</p>
              <p className="text-lg font-semibold text-emerald-400">
                {match.runRate}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-400 italic">Match yet to start</p>
        )}
      </div>
    </Link>
  );
}
