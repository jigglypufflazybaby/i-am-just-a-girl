"use client";

import { useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { addEntry } from "@/app/actions";
import { EXAMPLES } from "@/db/categories";

// examples that differ by category (same type name, different meaning)
const BY_CATEGORY: Record<string, string> = {
  "art:artist": "e.g. Claude Monet",
  "books:genre": "e.g. Gothic romance",
  "movies:genre": "e.g. Period drama",
};

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="btn-wine self-center disabled:opacity-60">
      {pending ? "pinning…" : "Add card"}
    </button>
  );
}

export function AddForm({
  category,
  kinds,
  defaultKind,
}: {
  category: string;
  kinds: string[];
  defaultKind: string;
}) {
  const [kind, setKind] = useState(defaultKind);
  const ref = useRef<HTMLFormElement>(null);
  const placeholder =
    BY_CATEGORY[`${category}:${kind}`] ?? EXAMPLES[kind] ?? "name";

  return (
    <form
      ref={ref}
      action={async (fd) => {
        await addEntry(fd);
        ref.current?.reset();
        setKind(defaultKind);
      }}
      className="mx-auto mb-16 flex max-w-lg flex-col gap-3 border-2 border-dashed p-6"
      style={{ borderColor: "var(--oxblood)", background: "rgba(245,239,198,0.6)" }}
    >
      <input type="hidden" name="category" value={category} />
      <p className="typewriter text-xs uppercase tracking-widest">
        Pin something new
      </p>

      {kinds.length > 1 ? (
        <select
          name="kind"
          value={kind}
          onChange={(e) => setKind(e.target.value)}
          className="field"
        >
          {kinds.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      ) : (
        <input type="hidden" name="kind" value={kinds[0]} />
      )}

      <input
        name="name"
        required
        maxLength={100}
        placeholder={placeholder}
        className="field"
      />
      <textarea
        name="description"
        maxLength={500}
        rows={2}
        placeholder="why I love it..."
        className="field"
      />
      <input
        name="imageUrl"
        placeholder="image link (optional, overrides the auto image)"
        className="field"
      />
      <Submit />
    </form>
  );
}