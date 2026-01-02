import PageHeader from "../components/PageHeader";
import TeamCard from "../components/TeamCard";

import { getTeams } from "../lib/team";

export default async function TeamsPage() {
  const teams = await getTeams();

  return (
    <div className="space-y-6">
      <PageHeader title="Teams" subtitle="International Cricket Teams" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teams.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </div>
  );
}
