import type { Ranking } from "../lib/rankings";

export default function RankingsTable({ rankings }: { rankings: Ranking[] }) {
  return (
    <div className="border border-slate-800 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-800 text-slate-300">
          <tr>
            <th className="p-3 text-left">#</th>
            <th className="text-left">Team</th>
            <th className="text-emerald-400">Rating</th>
          </tr>
        </thead>

        <tbody>
          {rankings.map((r, index) => (
            <tr
              key={r.id}
              className="
    border-t border-slate-800
    transition-colors
    hover:bg-slate-900
  "
            >
              <td className="p-3 font-bold text-slate-900">{index + 1}</td>

              <td className="font-semibold text-slate-900 hover:text-white">
                {r.team.name}
              </td>

              <td className="font-bold text-emerald-500">{r.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
