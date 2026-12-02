import { deleteEntry } from "@/app/actions";

type Entry = {
  id: number;
  category: string;
  kind: string | null;
  name: string;
  description: string | null;
  imageUrl: string | null;
  summary: string | null;
  sourceUrl: string | null;
};

const PAPERS = ["#a9c0cb", "#f5efc6", "#a5bcd6", "#bfb065"];
const TAPES = [
  "rgba(90,29,34,0.6)",
  "rgba(191,176,101,0.75)",
  "rgba(169,192,203,0.8)",
  "rgba(83,70,28,0.55)",
];
const TILTS = [-3, 2, -1.5, 3, -2.5, 1];

export function EntryCard({ entry }: { entry: Entry }) {
  const tilt = TILTS[entry.id % TILTS.length];
  const paper = PAPERS[entry.id % PAPERS.length];
  const tape = TAPES[(entry.id + 1) % TAPES.length];

  return (
    <article
      className="group relative mx-auto w-full max-w-xs transition-all duration-300 hover:z-20 hover:scale-105 hover:!rotate-0"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {/* delete */}
      <form
        action={deleteEntry}
        className="absolute -right-3 -top-3 z-30 opacity-0 transition-opacity group-hover:opacity-100"
      >
        <input type="hidden" name="id" value={entry.id} />
        <button
          title="Delete this card"
          className="flex h-8 w-8 items-center justify-center rounded-full text-sm shadow-lg"
          style={{ background: "var(--sceptre)", color: "var(--cream)" }}
        >
          ✕
        </button>
      </form>

      {/* coloured paper behind */}
      <div
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-sm transition-transform duration-300 group-hover:translate-x-5 group-hover:translate-y-5"
        style={{ background: paper, boxShadow: "0 8px 18px rgba(41,16,12,0.25)" }}
      />

      {/* polaroid */}
      <div
        className="relative p-3 pb-4"
        style={{ background: "#fbf9f1", boxShadow: "0 6px 16px rgba(41,16,12,0.3)" }}
      >
        {/* washi tape */}
        <div
          className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3"
          style={{
            background: tape,
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0 4px, transparent 4px 9px)",
          }}
        />

        <div
          className="flex aspect-square items-center justify-center overflow-hidden"
          style={{ background: "var(--parcel)" }}
        >
          {entry.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={entry.imageUrl}
              alt={entry.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="script text-7xl opacity-30">✦</span>
          )}
        </div>

        <h2 className="script mt-3 text-center text-3xl leading-none">
          {entry.name}
        </h2>

        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="pill">{entry.category}</span>
          {entry.kind && <span className="pill">{entry.kind}</span>}
        </div>
      </div>

      {/* info note */}
      {(entry.summary || entry.description) && (
        <div
          className="relative -mt-2 ml-6 rotate-2 p-3"
          style={{
            background: paper,
            boxShadow: "0 5px 12px rgba(41,16,12,0.25)",
          }}
        >
          {entry.description && (
            <p
              className="script text-2xl leading-tight"
              style={{ color: "var(--sceptre)" }}
            >
              {entry.description}
            </p>
          )}
          {entry.summary && (
            <p className="typewriter mt-1 line-clamp-4 text-[11px] leading-snug">
              {entry.summary}
            </p>
          )}
          {entry.sourceUrl && (
            <a
              href={entry.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="typewriter mt-1 block text-[10px] underline opacity-70"
            >
              read more →
            </a>
          )}
        </div>
      )}
    </article>
  );
}