import { Innings } from "../lib/innings";

export default function InningsCard({ innings }: { innings: Innings }) {
  return (
    <div className="border rounded-lg p-4 bg-slate-900">
      <div className="flex justify-between mb-2">
        <h4 className="font-bold text-white">
          {innings.team.shortName} – Innings {innings.inningsNumber}
        </h4>
        <span className="text-slate-400 text-sm">Overs: {innings.overs}</span>
      </div>

      <p className="text-2xl font-bold text-emerald-400">
        {innings.runs}/{innings.wickets}
      </p>
    </div>
  );
}
