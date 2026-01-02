import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="bg-slate-900 p-6 rounded-xl border border-slate-800">
        <h1 className="text-3xl font-bold text-emerald-400">
          Live Cricket Score App
        </h1>
        <p className="text-slate-400 mt-2">
          Real-time matches, live scores, commentary, standings, and rankings.
        </p>
      </section>

      {/* Navigation Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NavCard title="Teams" href="/teams" />
        <NavCard title="Matches" href="/matches" />
        <NavCard title="Players" href="/players" />
        <NavCard title="Standings" href="/standings" />
        <NavCard title="Rankings" href="/rankings" />
      </section>
    </div>
  );
}

function NavCard({ title, href }: { title: string; href: string }) {
  return (
    <Link
      href={href}
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-emerald-400 transition"
    >
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="text-slate-400 mt-1 text-sm">
        View {title.toLowerCase()} details
      </p>
    </Link>
  );
}
