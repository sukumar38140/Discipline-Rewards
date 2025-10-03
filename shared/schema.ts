import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const behaviors = pgTable("behaviors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  points: integer("points").notNull(),
  type: text("type").notNull(),
  category: text("category").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertBehaviorSchema = createInsertSchema(behaviors).omit({
  id: true,
  timestamp: true,
});

export type InsertBehavior = z.infer<typeof insertBehaviorSchema>;
export type Behavior = typeof behaviors.$inferSelect;
