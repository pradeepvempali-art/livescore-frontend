import PageHeader from "../components/PageHeader";
import PlayerCard from "../components/PlayerCard";
import { getPlayers } from "../lib/players";

export default async function PlayersPage() {
  const players = await getPlayers();

  return (
    <div className="space-y-6">
      <PageHeader title="Players" subtitle="All Registered Players" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}
