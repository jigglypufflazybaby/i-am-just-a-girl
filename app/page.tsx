import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { entries } from "@/db/schema";
import { CATEGORIES } from "@/db/categories";
import { findMusicPreview } from "@/db/lookup";
import { ContactEnvelope } from "@/components/ContactEnvelope";
import { FlipCard } from "@/components/FlipCard";
import { MusicPlayer } from "@/components/MusicPlayer";
import { RandomSassyPhrase } from "@/components/RandomSassyPhrase";
import { Vinyl } from "@/components/Vinyl";
import { formatMoodboardDate } from "@/lib/format-moodboard-date";
import "./anim.css";

export const dynamic = "force-dynamic";

const PAPER = "#f4f2ea";
const BLACK = "#1a1a1a";

const from = (x: string, y: string, r = "0deg"): CSSProperties =>
  ({ "--fx": x, "--fy": y, "--fr": r }) as CSSProperties;

type ScatteredTrinketStyle = CSSProperties & {
  "--trinket-top": string;
  "--trinket-left": string;
  "--trinket-left-mobile": string;
};

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function scatteredTrinketStyle(
  topRange: [number, number],
  leftRange: [number, number],
): ScatteredTrinketStyle {
  const left = randomBetween(...leftRange);
  return {
    "--trinket-top": `${randomBetween(...topRange).toFixed(1)}%`,
    "--trinket-left": `${left.toFixed(2)}rem`,
    "--trinket-left-mobile": `${Math.max(-0.75, Math.min(0.35, left / 3)).toFixed(2)}rem`,
  };
}

function Trinket({
  src,
  width,
  height,
  className = "",
  style,
}: {
  src: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Image
      className={`scrapbook-trinket ${className}`}
      src={src}
      alt=""
      width={width}
      height={height}
      loading="eager"
      unoptimized
      style={style}
    />
  );
}

/** The second photo inside the keepsake tin. */
const TIN_PHOTO = "/me.jpg";

/** A little leather journal, built from the leather texture. */
function JournalTrinket() {
  return (
    <span className="journal-trinket scroll-fly" aria-hidden="true">
      <span className="journal-trinket-pages" />
      <span className="journal-trinket-cover">
        <span className="journal-trinket-title script">notes</span>
        <span className="journal-trinket-heart">♥</span>
      </span>
      <span className="journal-trinket-strap" />
      <span className="journal-trinket-ribbon" />
    </span>
  );
}

function LidNoteScene() {
  return (
    <figure
      className="lid-note-scene scroll-fly"
      aria-label="A little note tucked into a silver keepsake tin"
    >
      <Image
        className="lid-note-art"
        src="/contact/files%20(8)/lid-trinket.png"
        alt=""
        width={736}
        height={876}
        unoptimized
      />
      <Trinket
        src="/contact/files%20(8)/matcha-glass-trinket.png"
        width={470}
        height={640}
        className="lid-note-matcha"
      />
      <figcaption className="lid-note-copy script">stay soft, stay sharp</figcaption>
      <div className="lid-note-decor" aria-hidden="true">
        <span className="lid-note-pearls" />
        <span className="lid-note-heart lid-note-heart-a">♥</span>
        <span className="lid-note-heart lid-note-heart-b">♥</span>
        <span className="lid-note-bow" />
        <Image
          src="/contact/files%20(8)/miffi-pin.png"
          alt=""
          width={396}
          height={517}
          className="lid-note-miffi"
          unoptimized
        />
        <Image
          src="/contact/files%20(8)/lily.png"
          alt=""
          width={664}
          height={900}
          className="lid-note-lily"
          unoptimized
        />
      </div>
      <div className="lid-note-trinkets" aria-hidden="true">
        <div className="lid-note-polaroid">
          <div className="lid-note-polaroid-image">
            <Image
              src="/contact/files%20(8)/id-photo.jpg"
              alt=""
              fill
              sizes="80px"
              unoptimized
            />
          </div>
          <span className="lid-note-polaroid-caption script">little memories</span>
        </div>
        <Image
          src="/contact/files%20(8)/compact-cutout.png"
          alt=""
          width={736}
          height={732}
          className="lid-note-item lid-note-compact"
          unoptimized
        />
        {/* Second photo, in a lace frame. Swap TIN_PHOTO for the new picture when it lands in public/. */}
        <div className="lid-note-lace-photo">
          <div className="lid-note-lace-photo-image">
            <Image src={TIN_PHOTO} alt="" fill sizes="70px" unoptimized />
          </div>
          <Image
            src="/contact/files%20(8)/lace.png"
            alt=""
            width={656}
            height={895}
            className="lid-note-lace-photo-frame"
            unoptimized
          />
        </div>
        <Image
          src="/contact/files%20(8)/typewriter-cutout.png"
          alt=""
          width={500}
          height={500}
          className="lid-note-item lid-note-typewriter"
          unoptimized
        />
      </div>
    </figure>
  );
}

function SpiralPin({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/contact/files%20(8)/spiral-trinket.png"
      alt=""
      width={308}
      height={304}
      className={className}
      unoptimized
    />
  );
}

function Tape({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/contact/files%20(8)/stor-cutout.png"
      alt=""
      width={736}
      height={736}
      className={`pointer-events-none absolute h-9 w-9 object-contain ${className}`}
      unoptimized
    />
  );
}

function MyPhoto({ position = "68% 45%" }: { position?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/contact/files%20(8)/id-photo.jpg"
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
    <div className={`id-info-cell relative px-3 pb-2 pt-1.5 ${className}`} style={{ minHeight: 68 }}>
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
        className="id-info-placeholder typewriter whitespace-nowrap text-center text-[10px] leading-tight tracking-[0.1em] sm:text-[13px] sm:tracking-[0.22em]"
        style={{ color: "#5c5952" }}
      >
        {ph}
      </p>
      <p
        className="id-info-hand script absolute bottom-1 right-3 whitespace-nowrap text-right"
        style={{
          fontSize: "clamp(1.05rem, 3.7vw, 1.45rem)",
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
    <FlipCard
      className="land w-full max-w-xl"
      back={
        <div className="id-card-back-content">
          <p className="typewriter text-xs uppercase tracking-[0.3em]">Riya Sudrik · ID</p>
          <p className="script text-5xl" style={{ color: "var(--oxblood)" }}>
            A little about me
          </p>
          <p className="typewriter text-center text-sm leading-relaxed">
            Based in Pune
            <br />
            Taurus · 24 April 2003
          </p>
          <p className="typewriter text-xs uppercase tracking-[0.2em]">
            Currently obsessed with
          </p>
          <p className="script text-3xl" style={{ color: "var(--oxblood)" }}>
            {currently}
          </p>
          <p className="typewriter mt-4 text-[10px] uppercase tracking-[0.2em] opacity-70">
            click to flip back
          </p>
        </div>
      }
    >
      <section className="w-full max-w-xl">
        <div
          className="p-6 sm:p-8"
          style={{ background: "#efede7", boxShadow: "0 12px 28px rgba(41,16,12,0.25)" }}
        >
          <div
            className="relative mt-5 border border-dashed"
            style={{ borderColor: "#2a2a2a" }}
          >
            <div className="flex gap-3 p-4 pt-0">
              {/* portrait and supplied frame */}
              <div className="relative -mt-5 w-[66%] shrink-0 -rotate-1">
                <div className="id-photo-frame">
                  <div className="id-photo-window">
                    <MyPhoto />
                  </div>
                  <Image
                    className="id-frame-overlay"
                    src="/contact/files%20(8)/frame-overlay.png"
                    alt=""
                    width={634}
                    height={728}
                    loading="eager"
                    unoptimized
                  />
                </div>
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
                    style={{
                      writingMode: "vertical-rl",
                      fontSize: "2.6rem",
                      lineHeight: 1,
                      color: BLACK,
                    }}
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
          <div className="id-info-table mt-6 border border-[#1a1a1a]">
            <Cell
              label="Name"
              ph="YOUR NAME HERE"
              hand="Riya Sudrik"
              className="border-b border-[#1a1a1a]"
            />
            <Cell
              label="Occupation"
              ph="YOUR OCCUPATION HERE"
              hand="whimsy diva"
              className="border-b border-[#1a1a1a]"
            />
            <div className="grid grid-cols-[1.25fr_1fr] border-b border-[#1a1a1a]">
              <Cell
                label="Born on"
                ph="YOUR BIRTHDATE"
                hand="24 April 2003"
                className="border-r border-[#1a1a1a]"
              />
              <Cell label="Sign" ph="YOUR SIGN" hand="Taurus" />
            </div>
            <div className="grid grid-cols-[1fr_1.4fr]">
              <Cell
                label="Born in"
                ph="YOUR CITY"
                hand="Pune"
                className="border-r border-[#1a1a1a]"
              />
              <Cell label="Obsessed with" ph="YOUR OBSESSION" hand={currently} />
            </div>
          </div>
        </div>
      </section>
    </FlipCard>
  );
}

function Television({ today }: { today: string }) {
  return (
    <div className="intro-tv-entry land card-hover">
      <figure className="tv-interest-card scroll-fly">
        <Image
          className="tv-interest-card-art"
          src="/contact/files%20(8)/greenlacelove-cutout.png"
          alt=""
          width={736}
          height={500}
          sizes="(max-width: 860px) 76vw, 28vw"
          unoptimized
        />
        <figcaption>
          <RandomSassyPhrase />
        </figcaption>
        <Trinket
          src="/contact/files%20(8)/cup-trinket.png"
          width={635}
          height={583}
          className="tv-interest-cup"
        />
      </figure>
      <div className="tv-moodboard">
        <Image
          className="tv-moodboard-wall"
          src="/contact/files%20(8)/bg.jpg"
          alt=""
          width={675}
          height={1200}
          sizes="(max-width: 860px) 100vw, 40vw"
          loading="eager"
          unoptimized
        />
        <Trinket
          src="/contact/files%20(8)/monstera-leaf-trinket.png"
          width={620}
          height={750}
          className="tv-wall-trinket tv-wall-leaf"
        />
        <div className="tv-moodboard-pad scroll-fly">
          <Image
            className="tv-moodboard-pad-art"
            src="/contact/files%20(8)/pad-cutout.png"
            alt=""
            width={675}
            height={1200}
            sizes="(max-width: 860px) 35vw, 18vw"
            unoptimized
          />
          <p className="tv-moodboard-pad-date script">{today}</p>
        </div>
        <figure className="tv-set scroll-fly">
          <div className="tv-frame">
            <div className="tv-screen-window">
              <video
                className="tv-video"
                aria-label="A home video playing on the TV"
                autoPlay
                controls={false}
                controlsList="nodownload noremoteplayback"
                disablePictureInPicture
                disableRemotePlayback
                loop
                muted
                playsInline
                preload="metadata"
                tabIndex={-1}
              >
                <source
                  src="/contact/files%20(8)/VID_20261203_155405.mp4"
                  type="video/mp4"
                />
                Your browser does not support embedded video.
              </video>
            </div>
            <Image
              className="tv-frame-art"
              src="/contact/files%20(8)/tv-frame.png"
              alt=""
              width={500}
              height={500}
              sizes="(max-width: 860px) 100vw, 35vw"
              loading="eager"
              unoptimized
            />
          </div>
        </figure>
      </div>
    </div>
  );
}

const FOLDER_SHAPE =
  "polygon(0 5%, 5% 5%, 7% 0, 24% 0, 26% 5%, 100% 5%, 100% 100%, 0 100%)";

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

const TILTS = [-4, 3, -2, 5, -5, 2];
const STRIP_FROM = [
  from("-60vw", "40px", "-20deg"),
  from("60vw", "-30px", "20deg"),
  from("-50vw", "-60px", "15deg"),
  from("55vw", "50px", "-25deg"),
  from("-40vw", "80px", "10deg"),
  from("40vw", "-80px", "-10deg"),
  from("50vw", "20px", "-15deg"),
];
const PINNED = [
  "lg:absolute lg:left-[3%] lg:top-[72%] lg:w-[14%] lg:-rotate-6",
  "lg:absolute lg:left-[21%] lg:top-[74%] lg:w-[14%] lg:rotate-3",
  "lg:absolute lg:left-[39%] lg:top-[71%] lg:w-[14%] lg:-rotate-2",
  "lg:absolute lg:left-[57%] lg:top-[73%] lg:w-[14%] lg:rotate-5",
  "lg:absolute lg:left-[75%] lg:top-[72%] lg:w-[14%] lg:-rotate-3",
];

export default async function Home() {
  // If the database is unreachable, still render the page (with no entries) instead of crashing.
  const latest = await db
    .select()
    .from(entries)
    .orderBy(desc(entries.createdAt))
    .limit(80)
    .catch((error: unknown) => {
      console.error("Could not load entries:", error);
      return [] as (typeof entries.$inferSelect)[];
    });

  const hero = latest.find((e) => e.imageUrl);
  const withImg = latest.filter((e) => e.imageUrl && e !== hero);
  const pinned = withImg.slice(0, 5);
  const records = latest.filter((e) => e.category === "music" && e.imageUrl).slice(0, 5);
  const musicTracks = await Promise.all(
    latest
      .filter((e) => e.category === "music" && e.kind?.toLowerCase() === "song")
      .slice(0, 5)
      .map(async (entry) => {
        const preview = await findMusicPreview(entry.name);
        return { id: entry.id, name: entry.name, preview };
      }),
  );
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
    .slice(0, 7);

  const currently = latest[0]?.name ?? "nothing yet";
  const today = formatMoodboardDate();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <nav className="typewriter flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs uppercase tracking-widest">
        {CATEGORIES.map((c) => (
          <Link key={c} href={`/${c}`} className="hover:underline">
            {c}
          </Link>
        ))}
      </nav>

      <h1
        className="hero-title script scroll-fly mt-6 text-center text-7xl sm:text-8xl"
        aria-label="I am just a girl"
        style={{ color: "var(--oxblood)" }}
      >
        I am just a girl
      </h1>

      <div className="intro-layout scroll-fly">
        <div className="intro-id-wrap scroll-fly">
          <Trinket
            src="/contact/files%20(8)/cherries-trinket.png"
            width={620}
            height={665}
            className="id-scene-trinket id-trinket-cherries"
            style={scatteredTrinketStyle([75, 78], [-1.6, 1.4])}
          />
          <Trinket
            src="/contact/files%20(8)/blue-orchid-trinket.png"
            width={724}
            height={667}
            className="id-scene-trinket id-trinket-orchid"
            style={scatteredTrinketStyle([40, 44], [-3.4, -1.1])}
          />
          <Trinket
            src="/contact/files%20(8)/star-trinket.png"
            width={479}
            height={457}
            className="id-scene-trinket id-trinket-star"
          />
          <JournalTrinket />
          <IdCard currently={currently} />
        </div>
        <LidNoteScene />
        <Television today={today} />
      </div>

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

        {/* index card */}
        <div
          className="fly card-hover relative z-[6] w-full max-w-md p-6 pl-10 lg:absolute lg:left-[5%] lg:top-[8%] lg:w-[42%] lg:max-w-none lg:-rotate-1"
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
          className="fly card-hover relative z-[7] w-full max-w-xs p-5 lg:absolute lg:left-[51%] lg:top-[14%] lg:w-[20%] lg:max-w-none lg:rotate-4"
          style={{
            background: "var(--chambray)",
            boxShadow: "0 8px 18px rgba(41,16,12,0.4)",
            ...from("30vw", "60px", "30deg"),
          }}
        >
          <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
          <p className="script text-4xl leading-none" style={{ color: "var(--oxblood)" }}>
            Welcome to my world
          </p>
          <p className="typewriter mt-2 text-[10px] leading-snug">
            everything here is something I love. new cards land the moment I pin them.
          </p>
        </div>

        {/* hero polaroid */}
        <div
          className="fly card-hover relative z-[8] w-52 rotate-3 lg:absolute lg:right-[3%] lg:top-[5%] lg:z-[8] lg:w-[22%]"
          style={from("40vw", "-40px", "30deg")}
        >
          <SpiralPin className="absolute -top-8 left-6 z-10 h-11 w-11 -rotate-12 object-contain" />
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
        <div className="interest-label-row relative z-[6] flex w-full max-w-lg flex-wrap justify-center gap-3 lg:absolute lg:left-[3%] lg:top-[50%] lg:w-[94%] lg:max-w-none lg:flex-nowrap lg:justify-between lg:gap-2">
          {nowItems.map((e, i) => {
            return (
              <Link
                key={e.id}
                href={`/${e.category}`}
                className="interest-lace-label fly card-hover transition-transform hover:z-30 hover:scale-110"
                style={{
                  rotate: `${TILTS[i % TILTS.length]}deg`,
                  filter: "drop-shadow(0 3px 4px rgba(41,16,12,0.2))",
                  ...STRIP_FROM[i % STRIP_FROM.length],
                }}
              >
                <Image
                  className="interest-lace-label-art"
                  src="/contact/files%20(8)/label-cutout.png"
                  alt=""
                  width={623}
                  height={607}
                  sizes="(max-width: 860px) 42vw, 11vw"
                  unoptimized
                />
                <span className="interest-lace-label-copy">
                  <span className="interest-lace-label-kicker typewriter">
                    {NOW[e.category] ?? e.category}
                  </span>
                  <span className="interest-lace-label-title script">{e.name}</span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* pinned polaroids */}
        {pinned.map((e, i) => (
          <Link
            key={e.id}
            href={`/${e.category}`}
            className={`fly card-hover relative z-[5] block w-44 transition-transform hover:z-30 hover:scale-105 ${PINNED[i]}`}
            style={from(i % 2 ? "30vw" : "-30vw", "60px", i % 2 ? "20deg" : "-20deg")}
          >
            <div className="p-2 pb-3" style={{ background: PAPER, boxShadow: "0 6px 14px rgba(41,16,12,0.45)" }}>
              <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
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
      <section className="music-scene relative mt-28">
        <h2
          className="script fly text-center text-6xl sm:text-7xl"
          style={{ color: "var(--oxblood)", ...from("0px", "60px") }}
        >
          on rotation
        </h2>
        <p className="typewriter mt-1 text-center text-[11px] uppercase tracking-[0.3em]">
          hover a record
        </p>
        <MusicPlayer tracks={musicTracks} />
        <div className="relative z-[1] mt-14 flex flex-wrap justify-center gap-x-6 gap-y-20 pb-6">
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
        <section className="mt-20">
          <h2
            className="script fly text-center text-6xl sm:text-7xl"
            style={{ color: "var(--oxblood)", ...from("0px", "60px") }}
          >
            everything else
          </h2>
          <div className="others-grid mx-auto mt-8 w-full">
            {others.map((e, i) => (
              <Link
                key={e.id}
                href={`/${e.category}`}
                className="fly card-hover relative mx-auto block w-full max-w-xs transition-transform hover:z-30 hover:scale-105"
                style={{
                  rotate: `${TILTS[i % TILTS.length]}deg`,
                  ...from(i % 2 ? "45vw" : "-45vw", "30px", i % 2 ? "25deg" : "-25deg"),
                }}
              >
                <div className="p-2 pb-4" style={{ background: PAPER, boxShadow: "0 8px 18px rgba(41,16,12,0.45)" }}>
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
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

      <ContactEnvelope />
    </main>
  );
}