import PageHeader from "../../components/PageHeader";
import MatchCard from "../../components/MatchCard";
import InningsCard from "../../components/InningsCard";
import CommentaryList from "../../components/CommentaryList";
import LiveRefresh from "../../components/LiveRefresh";

import { getMatchById } from "../../lib/matches";
import { getInningsByMatch } from "../../lib/innings";
import { getMatchResult } from "../../lib/matchResult";
import { getCommentaryByMatch } from "../../lib/commentary";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function MatchDetailsPage({ params }: Props) {
  const { id } = await params;

  const match = await getMatchById(id);
  const innings = await getInningsByMatch(id);
  const result = await getMatchResult(id);
  const commentary = await getCommentaryByMatch(id);

  const isLive = match.status === "LIVE";

  return (
    <div className="space-y-6">
      {/* 🔥 Auto refresh */}
      <LiveRefresh enabled={isLive} interval={4000} />

      {/* Header */}
      <PageHeader title={match.title} subtitle={match.venue} />

      {/* Match summary */}
      <MatchCard match={match} />

      {/* ================= SCORECARD ================= */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Scorecard</h3>

        {innings.length === 0 ? (
          <p className="text-slate-400">No innings data yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {innings
              .sort((a, b) => a.inningsNumber - b.inningsNumber)
              .map((inn) => (
                <InningsCard key={inn.id} innings={inn} />
              ))}
          </div>
        )}
      </div>

      {/* ================= MATCH RESULT ================= */}
      {result && (
        <div className="border rounded-lg p-4 bg-slate-900">
          <h3 className="text-lg font-bold text-white mb-2">Match Result</h3>

          {result.summary && (
            <p className="text-emerald-400 font-semibold">{result.summary}</p>
          )}

          {result.playerOfMatch && (
            <p className="text-slate-400 text-sm mt-1">
              Player of the Match: {result.playerOfMatch.name}
            </p>
          )}
        </div>
      )}

      {/* ================= COMMENTARY ================= */}
      <div className="border rounded-lg p-4 bg-slate-900">
        <h3 className="text-lg font-bold text-white mb-3">Commentary</h3>

        {commentary.length === 0 ? (
          <p className="text-slate-400">No commentary yet</p>
        ) : (
          <CommentaryList items={commentary} />
        )}
      </div>
    </div>
  );
}
