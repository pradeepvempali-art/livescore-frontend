import PageHeader from "../../components/PageHeader";
import Link from "next/link";
import { getTeamById } from "@/app/lib/team";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function TeamDetailsPage({ params }: Props) {
  const { id } = await params;
  const team = await getTeamById(id);

  return (
    <div className="space-y-6">
      <PageHeader title={team.name} subtitle={team.shortName} />

      {/* Team info */}
      <div className="border rounded-lg p-4 space-y-2">
        <p>
          <b>Coach:</b> {team.coach}
        </p>
        <p>
          <b>Captain:</b> {team.captain}
        </p>
      </div>

      {/* Players section */}
      <div>
        <h3 className="text-lg font-bold mb-3">Players</h3>

        {team.players.length === 0 ? (
          <p className="text-slate-400 text-sm">
            No players added to this team yet
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {team.players.map((player) => (
              <Link
                key={player.id}
                href={`/players/${player.id}`}
                className="border rounded-lg p-4 hover:border-emerald-400 transition"
              >
                <h4 className="font-semibold">{player.name}</h4>
                <p className="text-sm text-slate-400">{player.role}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
