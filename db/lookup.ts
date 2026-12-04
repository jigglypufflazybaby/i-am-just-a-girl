import type { Category } from "./categories";

export type Lookup = {
  imageUrl: string | null;
  summary: string | null;
  sourceUrl: string | null;
};

const EMPTY: Lookup = { imageUrl: null, summary: null, sourceUrl: null };
const HEADERS = { "User-Agent": "slambook/1.0 (personal project)" };

function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

// share of the query's words that appear in the candidate text (0 to 1)
function matchScore(query: string, candidate: string): number {
  const q = tokens(query);
  if (q.length === 0) return 0;
  const c = new Set(tokens(candidate));
  return q.filter((w) => c.has(w)).length / q.length;
}

const WIKI_HINTS: Record<string, string> = {
  song: "song",
  album: "album",
  movie: "film",
  show: "TV series",
  painting: "painting",
  book: "novel",
  artist: "",
};

type WikiPage = {
  title?: string;
  index?: number;
  extract?: string;
  fullurl?: string;
  thumbnail?: { source?: string };
};

async function fromWikipedia(name: string, kind: string | null): Promise<Lookup> {
  try {
    const hint = kind ? (WIKI_HINTS[kind] ?? "") : "";
    const params = new URLSearchParams({
      action: "query",
      format: "json",
      generator: "search",
      gsrsearch: `${name} ${hint}`.trim(),
      gsrlimit: "5",
      prop: "pageimages|extracts|info",
      inprop: "url",
      piprop: "thumbnail",
      pithumbsize: "1000",
      exintro: "1",
      explaintext: "1",
      exsentences: "4",
      exlimit: "5",
      redirects: "1",
    });
    const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, {
      headers: HEADERS,
      cache: "no-store",
    });
    const data = await res.json();
    const pages = Object.values(data?.query?.pages ?? {}) as WikiPage[];
    pages.sort((a, b) => (a.index ?? 99) - (b.index ?? 99));

    const best = pages.find((p) => matchScore(name, p.title ?? "") >= 0.5);
    if (!best) return EMPTY;

    return {
      imageUrl: best.thumbnail?.source ?? null,
      summary: best.extract ?? null,
      sourceUrl: best.fullurl ?? null,
    };
  } catch {
    return EMPTY;
  }
}

async function fromItunes(name: string, entity: "song" | "album") {
  try {
    const params = new URLSearchParams({
      term: name,
      media: "music",
      entity,
      limit: "5",
    });
    const res = await fetch(`https://itunes.apple.com/search?${params}`, {
      cache: "no-store",
    });
    const data = await res.json();
    const hit = (data?.results ?? []).find(
      (r: Record<string, string>) => {
        const candidateName = entity === "song" ? r.trackName : r.collectionName;
        return r.artworkUrl100 && matchScore(name, candidateName ?? "") >= 0.6;
      },
    );
    if (!hit) return null;
    return {
      imageUrl: (hit.artworkUrl100 as string).replace("100x100bb", "1000x1000bb"),
      sourceUrl: (hit.trackViewUrl ?? hit.collectionViewUrl ?? null) as string | null,
      previewUrl: (hit.previewUrl as string | undefined) ?? null,
      trackName: (hit.trackName as string | undefined) ?? name,
      artistName: (hit.artistName as string | undefined) ?? "",
    };
  } catch {
    return null;
  }
}

export async function findMusicPreview(name: string) {
  const result = await fromItunes(name, "song");
  if (!result?.previewUrl) return null;

  return {
    url: result.previewUrl,
    title: result.trackName,
    artist: result.artistName,
    sourceUrl: result.sourceUrl,
  };
}

async function fromOpenLibrary(name: string) {
  try {
    const res = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(name)}&limit=5&fields=title,author_name,cover_i,key`,
      { headers: HEADERS, cache: "no-store" },
    );
    const data = await res.json();
    const hit = (data?.docs ?? []).find(
      (d: { title?: string; author_name?: string[]; cover_i?: number }) =>
        d.cover_i &&
        matchScore(name, `${d.title ?? ""} ${(d.author_name ?? []).join(" ")}`) >= 0.6,
    );
    if (!hit) return null;
    return {
      imageUrl: `https://covers.openlibrary.org/b/id/${hit.cover_i}-L.jpg`,
      sourceUrl: `https://openlibrary.org${hit.key}`,
    };
  } catch {
    return null;
  }
}

export async function lookup(
  category: Category,
  kind: string | null,
  name: string,
  imageOverride?: string,
): Promise<Lookup> {
  const wiki = await fromWikipedia(name, kind);

  let imageUrl = wiki.imageUrl;
  let sourceUrl = wiki.sourceUrl;

  if (category === "music" && (kind === "song" || kind === "album")) {
    const music = await fromItunes(name, kind);
    if (music) {
      imageUrl = music.imageUrl;
      sourceUrl = wiki.sourceUrl ?? music.sourceUrl;
    }
  }

  if (category === "books" && kind === "book") {
    const book = await fromOpenLibrary(name);
    if (book) {
      imageUrl = book.imageUrl;
      sourceUrl = wiki.sourceUrl ?? book.sourceUrl;
    }
  }

  if (imageOverride) imageUrl = imageOverride;

  return { imageUrl, summary: wiki.summary, sourceUrl };
}