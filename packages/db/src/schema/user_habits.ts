import { relations } from "drizzle-orm";
import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { user } from "./auth";
import { habits } from "./habits";
import { habitLogs } from "./habit_logs";

export const userHabits = pgTable("user_habits", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  habitId: uuid("habit_id")
    .notNull()
    .references(() => habits.id, { onDelete: "cascade" }),
  targetPerDay: integer("target_per_day").notNull(), // how many times per day they want to do it
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userHabitsRelations = relations(userHabits, ({ one, many }) => ({
  user: one(user, {
    fields: [userHabits.userId],
    references: [user.id],
  }),
  habit: one(habits, {
    fields: [userHabits.habitId],
    references: [habits.id],
  }),
  logs: many(habitLogs),
}));
