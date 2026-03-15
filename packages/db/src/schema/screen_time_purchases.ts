import { relations } from "drizzle-orm";
import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export const screenTimePurchases = pgTable(
  "screen_time_purchases",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    minutesPurchased: integer("minutes_purchased").notNull(),
    pointsSpent: integer("points_spent").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    usedMinutes: integer("used_minutes").default(0).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("screen_time_purchases_userId_expiresAt_idx").on(
      table.userId,
      table.expiresAt,
    ),
  ],
);

export const screenTimePurchasesRelations = relations(
  screenTimePurchases,
  ({ one }) => ({
    user: one(user, {
      fields: [screenTimePurchases.userId],
      references: [user.id],
    }),
  }),
);
