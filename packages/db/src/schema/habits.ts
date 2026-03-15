import { relations } from "drizzle-orm";
import { pgTable, uuid, text, integer, boolean, pgEnum } from "drizzle-orm/pg-core";
import { userHabits } from "./user_habits";

export const habitCategoryEnum = pgEnum("habit_category", [
  "PHYSICAL",
  "MENTAL",
  "WELLNESS",
  "CREATIVE",
]);

export const habits = pgTable("habits", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  category: habitCategoryEnum("category").notNull(),
  pointsReward: integer("points_reward").notNull(),
  proofRequired: boolean("proof_required").default(false).notNull(),
  icon: text("icon").notNull(),
  isCustom: boolean("is_custom").default(false).notNull(),
});

export const habitsRelations = relations(habits, ({ many }) => ({
  userHabits: many(userHabits),
}));
