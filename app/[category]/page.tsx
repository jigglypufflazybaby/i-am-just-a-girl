import { notFound } from "next/navigation";
import Link from "next/link";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { entries } from "@/db/schema";
import { CATEGORIES, KINDS, kindPlural, type Category } from "@/db/categories";
import { AddForm } from "@/components/AddForm";
import { EntryCard } from "@/components/EntryCard";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ kind?: string }>;
}) {
  const { category } = await params;
  const { kind } = await searchParams;

  if (!CATEGORIES.includes(category as Category)) notFound();
  const cat = category as Category;
  const kinds = KINDS[cat];
  const activeKind = kind && kinds.includes(kind) ? kind : undefined;

  const rows = await db
    .select()
    .from(entries)
    .where(
      activeKind
        ? and(eq(entries.category, cat), eq(entries.kind, activeKind))
        : eq(entries.category, cat),
    )
    .orderBy(desc(entries.createdAt));

  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <Link href="/" className="typewriter text-sm underline opacity-70">
        ← back to all
      </Link>

      <header className="mt-4 mb-8 text-center">
        <h1 className="script text-8xl capitalize" style={{ color: "var(--oxblood)" }}>
          {cat}
        </h1>

        {kinds.length > 1 && (
          <nav className="mt-4 flex flex-wrap justify-center gap-2">
            <Link
              href={`/${cat}`}
              className="pill"
              style={!activeKind ? { background: "var(--chartreuse)" } : {}}
            >
              all
            </Link>
            {kinds.map((k) => (
              <Link
                key={k}
                href={`/${cat}?kind=${k}`}
                className="pill"
                style={activeKind === k ? { background: "var(--chartreuse)" } : {}}
              >
                {kindPlural(k)}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* TODO: owner-only (login comes later) */}
      <AddForm
        category={cat}
        kinds={kinds}
        defaultKind={activeKind ?? kinds[0]}
      />

      <section className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <EntryCard key={row.id} entry={row} />
        ))}
      </section>

      {rows.length === 0 && (
        <p className="script text-center text-4xl opacity-60">nothing here yet ✦</p>
      )}
    </main>
  );
}