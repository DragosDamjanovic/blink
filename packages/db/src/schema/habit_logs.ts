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
import { userHabits } from "./user_habits";

export const habitLogs = pgTable(
  "habit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    userHabitId: uuid("user_habit_id")
      .notNull()
      .references(() => userHabits.id, { onDelete: "cascade" }),
    proofUrl: text("proof_url"),
    notes: text("notes"),
    pointsEarned: integer("points_earned").notNull(),
    loggedAt: timestamp("logged_at").defaultNow().notNull(),
  },
  (table) => [
    index("habit_logs_userId_loggedAt_idx").on(table.userId, table.loggedAt),
    index("habit_logs_userId_userHabitId_idx").on(
      table.userId,
      table.userHabitId,
    ),
  ],
);

export const habitLogsRelations = relations(habitLogs, ({ one }) => ({
  user: one(user, {
    fields: [habitLogs.userId],
    references: [user.id],
  }),
  userHabit: one(userHabits, {
    fields: [habitLogs.userHabitId],
    references: [userHabits.id],
  }),
}));
