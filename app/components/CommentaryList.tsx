import { Commentary } from "../lib/commentary";

export default function CommentaryList({ items }: { items: Commentary[] }) {
  if (items.length === 0) {
    return (
      <p className="text-slate-400 text-sm">No commentary available yet</p>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((c) => (
        <div key={c.id} className="border-b border-slate-800 pb-2 text-sm">
          <span className="text-emerald-400 font-semibold mr-2">
            {c.over}.{c.ball}
          </span>

          <span className="text-white">{c.text}</span>

          <span className="ml-2 text-slate-400">({c.runs})</span>
        </div>
      ))}
    </div>
  );
}
