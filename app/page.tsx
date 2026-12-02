import Link from "next/link";
import type { CSSProperties } from "react";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { entries } from "@/db/schema";
import { CATEGORIES } from "@/db/categories";
import { Vinyl } from "@/components/Vinyl";
import "./anim.css";

export const dynamic = "force-dynamic";

const PAPER = "#f4f2ea";
const BLACK = "#1a1a1a";

const from = (x: string, y: string, r = "0deg"): CSSProperties =>
  ({ "--fx": x, "--fy": y, "--fr": r }) as CSSProperties;

function Star({ size = 40, className = "", style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#99a3a8" />
          <stop offset="0.6" stopColor="#e9eef0" />
          <stop offset="1" stopColor="#6c757b" />
        </linearGradient>
      </defs>
      <path
        d="M50 2 L61 38 L98 50 L61 62 L50 98 L39 62 L2 50 L39 38 Z"
        fill="url(#silver)"
        stroke="#5b6368"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Clip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 80" width="26" height="70" className={className} aria-hidden>
      <path
        d="M10 70 V18 a9 9 0 0 1 18 0 V60 a6 6 0 0 1 -12 0 V24"
        fill="none"
        stroke="#8d969b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SafetyPin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 50 130" width="44" height="115" className={className} aria-hidden>
      <defs>
        <linearGradient id="pin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6f6f6" />
          <stop offset="0.5" stopColor="#8a9094" />
          <stop offset="1" stopColor="#e4e4e4" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#pin)" strokeWidth="3.2" strokeLinecap="round">
        <path d="M32 6 C 42 6 42 22 32 22 L 14 108" />
        <path d="M26 14 L 7 104" />
      </g>
      <rect x="1" y="98" width="24" height="24" rx="6" transform="rotate(14 13 110)" fill="url(#pin)" stroke="#6c7378" />
    </svg>
  );
}

function Tape({ color, className = "" }: { color: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`absolute h-6 w-20 ${className}`}
      style={{
        background: color,
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.28) 0 4px, transparent 4px 9px)",
      }}
    />
  );
}

function MyPhoto({ position = "68% 45%" }: { position?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/me.jpg"
      alt="Riya"
      className="h-full w-full object-cover"
      style={{
        objectPosition: position,
        filter: "grayscale(1) contrast(1.1) brightness(0.95)",
      }}
    />
  );
}

function Cell({
  label,
  ph,
  hand,
  className = "",
}: {
  label: string;
  ph: string;
  hand: string;
  className?: string;
}) {
  return (
    <div className={`relative px-3 pb-2 pt-1.5 ${className}`} style={{ minHeight: 68 }}>
      <p
        style={{
          fontFamily: "'Arial Narrow', Arial, sans-serif",
          fontSize: 11,
          textTransform: "uppercase",
        }}
      >
        {label}
      </p>
      <p
        className="typewriter text-center text-[13px] tracking-[0.22em]"
        style={{ color: "#5c5952" }}
      >
        {ph}
      </p>
      <p
        className="absolute bottom-1 right-3 text-right"
        style={{
          fontFamily: "var(--font-hand), cursive",
          fontSize: "1.45rem",
          lineHeight: 1,
          color: "#111",
          transform: "rotate(-2deg)",
        }}
      >
        {hand}
      </p>
    </div>
  );
}

function IdCard({ currently }: { currently: string }) {
  return (
    <section className="land mx-auto mt-10 w-full max-w-xl">
      <div
        className="p-6 sm:p-8"
        style={{ background: "#efede7", boxShadow: "0 12px 28px rgba(41,16,12,0.25)" }}
      >
        <div className="relative mt-5 border border-dashed" style={{ borderColor: "#2a2a2a" }}>
          <div className="flex gap-3 p-4 pt-0">
            {/* polaroid with pin */}
            <div className="relative -mt-5 w-[60%] shrink-0 -rotate-1">
              <div
                className="p-2.5 pb-3"
                style={{ background: PAPER, boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }}
              >
                <div style={{ background: "#c8c5be", padding: "3.2rem 0.9rem 0.9rem" }}>
                  <div className="aspect-[8/7] overflow-hidden" style={{ background: "#8d8a84" }}>
                    <MyPhoto />
                  </div>
                </div>
              </div>
              <SafetyPin className="absolute -right-4 -top-3 z-10 rotate-[22deg]" />
            </div>

            {/* title column */}
            <div className="flex min-w-0 flex-1 flex-col">
              <p
                className="typewriter pt-4 text-right text-xs tracking-[0.2em]"
                style={{ color: "#3a3a3a" }}
              >
                24.04.03
              </p>
              <div className="mt-3 flex flex-1 items-start justify-end gap-1 overflow-hidden">
                <span
                  className="script"
                  style={{ writingMode: "vertical-rl", fontSize: "2.6rem", lineHeight: 1, color: BLACK }}
                >
                  I am just a girl
                </span>
                <span
                  style={{
                    writingMode: "vertical-rl",
                    fontFamily: "var(--font-serif), serif",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    fontSize: "1.45rem",
                    lineHeight: 1,
                    color: BLACK,
                  }}
                >
                  RIYA SUDRIK
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* table */}
        <div className="mt-6 border border-[#1a1a1a]">
          <Cell label="Name" ph="YOUR NAME HERE" hand="Riya Sudrik" className="border-b border-[#1a1a1a]" />
          <Cell
            label="Occupation"
            ph="YOUR OCCUPATION HERE"
            hand="software developer"
            className="border-b border-[#1a1a1a]"
          />
          <div className="grid grid-cols-[1.25fr_1fr] border-b border-[#1a1a1a]">
            <Cell label="Born on" ph="YOUR BIRTHDATE" hand="24 April 2003" className="border-r border-[#1a1a1a]" />
            <Cell label="Sign" ph="YOUR SIGN" hand="Taurus" />
          </div>
          <div className="grid grid-cols-[1fr_1.4fr]">
            <Cell label="Born in" ph="YOUR CITY" hand="Pune" className="border-r border-[#1a1a1a]" />
            <Cell label="Obsessed with" ph="YOUR OBSESSION" hand={currently} />
          </div>
        </div>
      </div>
    </section>
  );
}

const FOLDER_SHAPE =
  "polygon(0 5%, 5% 5%, 7% 0, 24% 0, 26% 5%, 100% 5%, 100% 100%, 0 100%)";
const TICKET =
  "polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%, 10px 50%)";

const NOW: Record<string, string> = {
  music: "listening to",
  books: "reading",
  movies: "watching",
  art: "admiring",
  food: "craving",
  fashion: "wearing",
  places: "dreaming of",
  people: "inspired by",
  hobbies: "into",
};

const STRIP_STYLES = [
  { bg: "var(--chartreuse)", fg: "var(--fig)" },
  { bg: "var(--chambray)", fg: "var(--fig)" },
  { bg: "var(--capers)", fg: "var(--parcel)" },
  { bg: "#f4f2ea", fg: "var(--oxblood)" },
];
const TILTS = [-4, 3, -2, 5, -5, 2];
const STRIP_FROM = [
  from("-60vw", "40px", "-20deg"),
  from("60vw", "-30px", "20deg"),
  from("-50vw", "-60px", "15deg"),
  from("55vw", "50px", "-25deg"),
  from("-40vw", "80px", "10deg"),
  from("40vw", "-80px", "-10deg"),
];
const PINNED = [
  "lg:absolute lg:left-[5%] lg:top-[70%] lg:w-[16%] lg:-rotate-6",
  "lg:absolute lg:left-[27%] lg:top-[72%] lg:w-[15%] lg:rotate-3",
  "lg:absolute lg:left-[49%] lg:top-[69%] lg:w-[16%] lg:-rotate-2",
  "lg:absolute lg:left-[72%] lg:top-[71%] lg:w-[15%] lg:rotate-5",
];

export default async function Home() {
  const latest = await db
    .select()
    .from(entries)
    .orderBy(desc(entries.createdAt))
    .limit(80);

  const hero = latest.find((e) => e.imageUrl);
  const withImg = latest.filter((e) => e.imageUrl && e !== hero);
  const pinned = withImg.slice(0, 4);
  const records = latest.filter((e) => e.category === "music" && e.imageUrl).slice(0, 5);
  const others = withImg
    .filter((e) => e.category !== "music" && !pinned.includes(e))
    .slice(0, 6);

  const seen = new Set<string>();
  const nowItems = latest
    .filter((e) => {
      if (seen.has(e.category)) return false;
      seen.add(e.category);
      return true;
    })
    .slice(0, 6);

  const currently = latest[0]?.name ?? "nothing yet";

  return (
    <main className="mx-auto max-w-6xl overflow-x-clip px-4 py-10">
      <nav className="typewriter flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs uppercase tracking-widest">
        {CATEGORIES.map((c) => (
          <Link key={c} href={`/${c}`} className="hover:underline">
            {c}
          </Link>
        ))}
      </nav>

      <h1
        className="script mt-6 text-center text-7xl sm:text-8xl"
        style={{ color: "var(--oxblood)" }}
      >
        I am just a girl
      </h1>

      <IdCard currently={currently} />

      {/* folder */}
      <section className="relative mt-24 flex flex-col items-center gap-10 px-6 py-16 lg:block lg:h-[900px] lg:p-0">
        <div
          className="absolute inset-0 translate-x-3 translate-y-3"
          style={{ background: "var(--fig)", clipPath: FOLDER_SHAPE }}
        />
        <div className="absolute inset-0" style={{ background: "var(--oxblood)", clipPath: FOLDER_SHAPE }} />
        <p
          className="typewriter absolute left-[8.5%] top-[0.6%] hidden text-[11px] uppercase tracking-[0.3em] lg:block"
          style={{ color: "var(--parcel)" }}
        >
          interests
        </p>

        <p
          className="script pointer-events-none absolute bottom-3 left-0 hidden w-full select-none text-center leading-none lg:block"
          style={{
            fontSize: "clamp(4rem, 11vw, 9rem)",
            color: "transparent",
            WebkitTextStroke: "1px rgba(229,227,218,0.4)",
          }}
        >
          my interests
        </p>

        <Star size={34} className="fly absolute left-[2%] top-[9%] hidden lg:block" style={from("-30vw", "-20px")} />
        <Star size={44} className="fly absolute right-[2%] top-[47%] hidden lg:block" style={from("30vw", "40px")} />
        <Star size={26} className="fly absolute left-[48%] top-[6%] hidden lg:block" style={from("10vw", "-60px")} />
        <Star size={38} className="fly absolute left-[3%] top-[64%] hidden lg:block" style={from("-20vw", "60px")} />

        {/* index card */}
        <div
          className="fly relative z-[6] w-full max-w-md p-6 pl-10 lg:absolute lg:left-[5%] lg:top-[8%] lg:w-[42%] lg:max-w-none lg:-rotate-1"
          style={{
            background: "var(--parcel)",
            boxShadow: "0 12px 26px rgba(41,16,12,0.45)",
            ...from("-30vw", "-100px", "-8deg"),
          }}
        >
          <span className="absolute left-3 top-8 h-3 w-3 rounded-full" style={{ background: "var(--oxblood)" }} />
          <span className="absolute left-3 top-1/2 h-3 w-3 rounded-full" style={{ background: "var(--oxblood)" }} />
          <span className="absolute bottom-8 left-3 h-3 w-3 rounded-full" style={{ background: "var(--oxblood)" }} />

          <p className="typewriter mb-4 text-xs font-bold uppercase leading-tight tracking-widest">
            Welcome
            <br />
            to the world of
          </p>

          <div className="typewriter border text-[11px]" style={{ borderColor: "var(--fig)" }}>
            {(
              [
                ["Name", "Riya Sudrik"],
                ["Born in", "Pune"],
                ["Born on", "24 April 2003"],
                ["Star sign", "Taurus"],
                ["Obsessed with", currently],
              ] as [string, string][]
            ).map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[40%_1fr] border-b last:border-b-0"
                style={{ borderColor: "var(--fig)" }}
              >
                <span className="border-r p-2 uppercase tracking-wider" style={{ borderColor: "var(--fig)" }}>
                  {label}
                </span>
                <span className="script p-2 text-2xl leading-none" style={{ color: "var(--oxblood)" }}>
                  {value}
                </span>
              </div>
            ))}
          </div>

          <p className="script mt-4 text-3xl" style={{ color: "var(--oxblood)" }}>
            a collection of things I love
          </p>
        </div>

        {/* blue note */}
        <div
          className="fly relative z-[7] w-full max-w-xs p-5 lg:absolute lg:left-[51%] lg:top-[14%] lg:w-[20%] lg:max-w-none lg:rotate-4"
          style={{
            background: "var(--chambray)",
            boxShadow: "0 8px 18px rgba(41,16,12,0.4)",
            ...from("30vw", "60px", "30deg"),
          }}
        >
          <Tape color="rgba(191,176,101,0.85)" className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
          <p className="script text-4xl leading-none" style={{ color: "var(--oxblood)" }}>
            Welcome to my world
          </p>
          <p className="typewriter mt-2 text-[10px] leading-snug">
            everything here is something I love. new cards land the moment I pin them.
          </p>
        </div>

        {/* hero polaroid */}
        <div
          className="fly relative z-[8] w-52 rotate-3 lg:absolute lg:right-[3%] lg:top-[5%] lg:w-[22%]"
          style={from("40vw", "-40px", "30deg")}
        >
          <Clip className="absolute -top-8 left-6 z-10" />
          <Link
            href={hero ? `/${hero.category}` : "/music"}
            className="block p-3 pb-7 transition-transform hover:scale-105"
            style={{ background: PAPER, boxShadow: "0 10px 22px rgba(41,16,12,0.45)" }}
          >
            <div
              className="flex aspect-[4/5] items-center justify-center overflow-hidden"
              style={{ background: "var(--parcel)" }}
            >
              {hero?.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={hero.imageUrl} alt={hero.name} className="h-full w-full object-cover" />
              )}
            </div>
            <p className="script mt-2 text-center text-3xl leading-none">
              {hero?.name ?? "pin your first card"}
            </p>
          </Link>
        </div>

        {/* strips */}
        <div className="relative z-[6] flex w-full max-w-lg flex-wrap justify-center gap-3 lg:absolute lg:left-[5%] lg:top-[54%] lg:w-[90%] lg:max-w-none lg:justify-start">
          {nowItems.map((e, i) => {
            const s = STRIP_STYLES[i % STRIP_STYLES.length];
            return (
              <Link
                key={e.id}
                href={`/${e.category}`}
                className="fly block px-6 py-2 transition-transform hover:z-30 hover:scale-110"
                style={{
                  background: s.bg,
                  color: s.fg,
                  clipPath: TICKET,
                  rotate: `${TILTS[i % TILTS.length]}deg`,
                  filter: "drop-shadow(0 4px 4px rgba(41,16,12,0.4))",
                  ...STRIP_FROM[i % STRIP_FROM.length],
                }}
              >
                <span className="typewriter block text-[10px] uppercase tracking-[0.25em]">
                  {NOW[e.category] ?? e.category}
                </span>
                <span className="script block text-2xl leading-none">{e.name}</span>
              </Link>
            );
          })}
        </div>

        {/* pinned polaroids */}
        {pinned.map((e, i) => (
          <Link
            key={e.id}
            href={`/${e.category}`}
            className={`fly relative z-[5] block w-44 transition-transform hover:z-30 hover:scale-105 ${PINNED[i]}`}
            style={from(i % 2 ? "30vw" : "-30vw", "60px", i % 2 ? "20deg" : "-20deg")}
          >
            <div className="p-2 pb-3" style={{ background: PAPER, boxShadow: "0 6px 14px rgba(41,16,12,0.45)" }}>
              <Tape
                color={i % 2 ? "rgba(169,192,203,0.85)" : "rgba(191,176,101,0.85)"}
                className="-top-3 left-1/2 w-16 -translate-x-1/2 -rotate-3"
              />
              <div className="aspect-square overflow-hidden" style={{ background: "var(--parcel)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.imageUrl!} alt={e.name} className="h-full w-full object-cover" />
              </div>
              <p className="script mt-2 truncate text-center text-2xl leading-none">{e.name}</p>
              <p className="typewriter text-center text-[10px] uppercase tracking-widest opacity-70">
                {e.category}
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* vinyl */}
      <section className="mt-28">
        <h2
          className="script fly text-center text-6xl sm:text-7xl"
          style={{ color: "var(--oxblood)", ...from("0px", "60px") }}
        >
          on rotation
        </h2>
        <p className="typewriter mt-1 text-center text-[11px] uppercase tracking-[0.3em]">
          hover a record
        </p>
        <div className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-20 pb-6">
          {records.map((r, i) => (
            <Vinyl
              key={r.id}
              name={r.name}
              image={r.imageUrl!}
              href="/music"
              style={{
                rotate: `${TILTS[i % TILTS.length] / 2}deg`,
                ...from(i % 2 ? "50vw" : "-50vw", "40px", i % 2 ? "20deg" : "-20deg"),
              }}
            />
          ))}
          {records.length === 0 && (
            <p className="script text-3xl opacity-60">
              add a song or album under Music and it becomes a record
            </p>
          )}
        </div>
      </section>

      {/* polaroid pile */}
      {others.length > 0 && (
        <section className="mt-28">
          <h2
            className="script fly text-center text-6xl sm:text-7xl"
            style={{ color: "var(--oxblood)", ...from("0px", "60px") }}
          >
            everything else
          </h2>
          <div className="mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-x-10 gap-y-16 px-4">
            {others.map((e, i) => (
              <Link
                key={e.id}
                href={`/${e.category}`}
                className="fly relative block w-48 transition-transform hover:z-30 hover:scale-105 sm:w-52"
                style={{
                  rotate: `${TILTS[i % TILTS.length]}deg`,
                  ...from(i % 2 ? "45vw" : "-45vw", "30px", i % 2 ? "25deg" : "-25deg"),
                }}
              >
                <div className="p-2 pb-4" style={{ background: PAPER, boxShadow: "0 8px 18px rgba(41,16,12,0.45)" }}>
                  <Tape
                    color={i % 2 ? "rgba(169,192,203,0.85)" : "rgba(191,176,101,0.85)"}
                    className="-top-3 left-1/2 w-16 -translate-x-1/2 -rotate-3"
                  />
                  <div className="aspect-square overflow-hidden" style={{ background: "var(--parcel)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={e.imageUrl!} alt={e.name} className="h-full w-full object-cover" />
                  </div>
                  <p className="script mt-2 truncate text-center text-2xl leading-none">{e.name}</p>
                  <p className="typewriter text-center text-[10px] uppercase tracking-widest opacity-70">
                    {e.category}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ghost script */}
      <p
        className="script fly pointer-events-none mt-32 select-none whitespace-nowrap text-center leading-none"
        style={{
          fontSize: "clamp(5rem, 17vw, 15rem)",
          color: "transparent",
          WebkitTextStroke: "1px var(--fig)",
          ...from("0px", "120px"),
        }}
      >
        Riya Sudrik
      </p>
    </main>
  );
}