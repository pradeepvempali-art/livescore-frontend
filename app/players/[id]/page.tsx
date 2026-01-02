import PageHeader from "../../components/PageHeader";
import PlayerCard from "../../components/PlayerCard";
import { getPlayerById, getPlayersByTeam } from "../../lib/players";
import { getPlayerStatsByPlayer } from "../../lib/playerStats";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PlayerProfilePage({ params }: Props) {
  const { id } = await params;

  // 🔹 Player identity
  const player = await getPlayerById(id);

  // 🔹 Player stats
  const stats = await getPlayerStatsByPlayer(id);

  // 🔹 Team members
  const teamPlayers = await getPlayersByTeam(player.team.id);
  const teammates = teamPlayers.filter((p) => p.id !== id);

  // 🔥 Aggregate stats
  const matches = stats.length;
  const runs = stats.reduce((s, x) => s + (x.runs ?? 0), 0);
  const balls = stats.reduce((s, x) => s + (x.ballsFaced ?? 0), 0);
  const wickets = stats.reduce((s, x) => s + (x.wickets ?? 0), 0);
  const overs = stats.reduce((s, x) => s + (x.overs ?? 0), 0);
  const runsConceded = stats.reduce((s, x) => s + (x.runsConceded ?? 0), 0);

  const strikeRate = balls > 0 ? ((runs / balls) * 100).toFixed(1) : "—";

  const economy = overs > 0 ? (runsConceded / overs).toFixed(1) : "—";

  return (
    <div className="space-y-8">
      <PageHeader
        title={player.name}
        subtitle={`${player.role} • ${player.team.name}`}
      />

      {/* 📊 Player Stats */}
      <div className="border rounded-lg p-4 bg-slate-900 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Matches" value={matches} />
        <Stat label="Runs" value={runs} />
        <Stat label="Wickets" value={wickets} />
        <Stat label="Strike Rate" value={strikeRate} />
        <Stat label="Economy" value={economy} />
      </div>

      {/* ℹ️ Player Info */}
      <div className="border rounded-lg p-4 bg-slate-900 space-y-1">
        <p>
          <b>Batting Style:</b> {player.battingStyle ?? "—"}
        </p>
        <p>
          <b>Bowling Style:</b> {player.bowlingStyle ?? "—"}
        </p>
      </div>

      {/* 👥 Team Members */}
      {teammates.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Other {player.team.shortName} Players
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {teammates.map((p) => (
              <PlayerCard key={p.id} player={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  );
}
