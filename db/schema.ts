import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const entries = pgTable("entries", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  kind: text("kind"),
  name: text("name").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  summary: text("summary"),
  sourceUrl: text("source_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});