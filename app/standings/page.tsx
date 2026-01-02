import PageHeader from "../components/PageHeader";
import StandingsTable from "../components/StandingsTable";
import { getStandings } from "../lib/standings";

export default async function StandingsPage() {
  const standings = await getStandings();

  return (
    <div className="space-y-6">
      <PageHeader title="Standings" subtitle="Points Table" />

      <StandingsTable standings={standings} />
    </div>
  );
}
