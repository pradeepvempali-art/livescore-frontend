import PageHeader from "../components/PageHeader";

import MatchCard from "../components/MatchCard";
import { getMatches } from "../lib/matches";

export default async function MatchesPage() {
  const matches = await getMatches();

  return (
    <div className="space-y-6">
      <PageHeader title="Matches" subtitle="Live • Upcoming • Completed" />

      <div className="space-y-4">
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </div>
  );
}
