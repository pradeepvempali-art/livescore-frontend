import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Teams", href: "/teams" },
  { label: "Matches", href: "/matches" },
  { label: "Players", href: "/players" },
  { label: "Standings", href: "/standings" },
  { label: "Rankings", href: "/rankings" },
];

export default function Navbar() {
  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-emerald-400">
          LiveScore
        </Link>

        {/* Links */}
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-slate-300 hover:text-emerald-400 transition text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
