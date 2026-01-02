import PageHeader from "../components/PageHeader";
import RankingsTable from "../components/RankingsTable";
import { getRankings } from "../lib/rankings";

export default async function RankingsPage() {
  const [odi, t20, test] = await Promise.all([
    getRankings("ODI"),
    getRankings("T20"),
    getRankings("TEST"),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title="Rankings" subtitle="ICC Team Rankings" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ODI */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="px-4 py-3 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-800">ODI</h2>
            <p className="text-sm text-slate-500">50 Over Rankings</p>
          </div>
          <RankingsTable rankings={odi} />
        </div>

        {/* T20 */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="px-4 py-3 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-800">T20</h2>
            <p className="text-sm text-slate-500">20 Over Rankings</p>
          </div>
          <RankingsTable rankings={t20} />
        </div>

        {/* TEST */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="px-4 py-3 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-800">TEST</h2>
            <p className="text-sm text-slate-500">Test Cricket Rankings</p>
          </div>
          <RankingsTable rankings={test} />
        </div>
      </div>
    </div>
  );
}
