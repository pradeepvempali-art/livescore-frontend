import type { Standing } from "../lib/standings";

export default function StandingsTable({
  standings,
}: {
  standings: Standing[];
}) {
  return (
    <div className="border border-slate-800 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-800 text-slate-300">
          <tr>
            <th className="p-3 text-left">Team</th>
            <th>P</th>
            <th>W</th>
            <th>L</th>
            <th className="text-emerald-400">Pts</th>
          </tr>
        </thead>

        <tbody>
          {standings.map((s) => (
            <tr
              key={s.id}
              className="
    border-t border-slate-800
    transition-colors
    hover:bg-slate-900
  "
            >
              <td className="p-3 font-semibold text-slate-900 hover:text-white">
                {s.team.name}
              </td>

              <td className="text-center text-slate-900">{s.played}</td>
              <td className="text-center text-slate-900">{s.won}</td>
              <td className="text-center text-slate-900">{s.lost}</td>

              <td className="text-center font-bold text-emerald-500">
                {s.points}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
