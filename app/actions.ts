"use server";

import { z } from "zod";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { entries } from "@/db/schema";
import { CATEGORIES, KINDS } from "@/db/categories";
import { lookup } from "@/db/lookup";

const EntrySchema = z.object({
  category: z.enum(CATEGORIES),
  kind: z.string().trim().max(30).optional(),
  name: z.string().trim().min(1, "Name is required").max(100),
  description: z.string().trim().max(500).optional(),
  imageUrl: z.string().trim().url().max(1000).optional(),
});

export async function addEntry(formData: FormData) {
  const parsed = EntrySchema.safeParse({
    category: formData.get("category"),
    kind: formData.get("kind") || undefined,
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    imageUrl: formData.get("imageUrl") || undefined,
  });

  if (!parsed.success) return;

  const { category, kind, name, description, imageUrl } = parsed.data;

  if (kind && !KINDS[category].includes(kind)) return;

  const found = await lookup(category, kind ?? null, name, imageUrl);

  await db.insert(entries).values({
    category,
    kind: kind ?? null,
    name,
    description,
    ...found,
  });

  revalidatePath(`/${category}`);
  revalidatePath("/");
}

export async function deleteEntry(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  // TODO: only the owner should be allowed to do this (login comes later)
  await db.delete(entries).where(eq(entries.id, id));

  revalidatePath("/", "layout");
}