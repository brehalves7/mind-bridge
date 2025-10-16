import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  varchar,
} from "drizzle-orm/pg-core";

// Tabela de Depoimentos
export const testimonials = pgTable("testimonials", {
  id: uuid("id").defaultRandom().primaryKey(),
  content: text("content").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  likes: integer("likes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tabela de Likes
export const likes = pgTable("likes", {
  id: uuid("id").defaultRandom().primaryKey(),
  testimonialId: uuid("testimonial_id").references(() => testimonials.id),
  userSession: varchar("user_session", { length: 100 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type NewTestimonial = typeof testimonials.$inferInsert;
export type Like = typeof likes.$inferSelect;
