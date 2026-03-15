import { seedHabits } from "./seeders/habitsSeeder";

async function main() {
  await seedHabits();
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
