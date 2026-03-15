import { db } from "../index";
import { habits } from "../schema/habits";
import { habitsData } from "../data/habitsData";

export async function seedHabits() {
  console.log("Seeding habits...");

  await db
    .insert(habits)
    .values(habitsData.map((h) => ({ ...h, isCustom: false })))
    .onConflictDoNothing();

  console.log(`Seeded ${habitsData.length} habits.`);
}
