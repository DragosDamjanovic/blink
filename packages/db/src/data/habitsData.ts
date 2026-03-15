import { habitCategoryEnum } from "../schema/habits";

type HabitCategory = (typeof habitCategoryEnum.enumValues)[number];

type HabitData = {
  name: string;
  description: string;
  category: HabitCategory;
  pointsReward: number;
  proofRequired: boolean;
  icon: string;
};

export const habitsData: HabitData[] = [
  // PHYSICAL
  {
    name: "Go to the gym",
    description: "Complete a full workout session at the gym",
    category: "PHYSICAL",
    pointsReward: 50,
    proofRequired: false,
    icon: "dumbbell",
  },
  {
    name: "Go for a run",
    description: "Run for at least 20 minutes",
    category: "PHYSICAL",
    pointsReward: 40,
    proofRequired: false,
    icon: "person-running",
  },
  {
    name: "Walk 10,000 steps",
    description: "Hit your daily step goal",
    category: "PHYSICAL",
    pointsReward: 30,
    proofRequired: false,
    icon: "footprints",
  },
  {
    name: "Stretch or yoga",
    description: "Do a stretching or yoga session for at least 15 minutes",
    category: "PHYSICAL",
    pointsReward: 25,
    proofRequired: false,
    icon: "yoga",
  },
  // MENTAL
  {
    name: "Read for 30 minutes",
    description: "Read a book or article for at least 30 minutes",
    category: "MENTAL",
    pointsReward: 35,
    proofRequired: false,
    icon: "book",
  },
  {
    name: "Meditate",
    description: "Complete a mindfulness or meditation session",
    category: "MENTAL",
    pointsReward: 30,
    proofRequired: false,
    icon: "brain",
  },
  {
    name: "Journal",
    description: "Write in your journal for at least 10 minutes",
    category: "MENTAL",
    pointsReward: 25,
    proofRequired: false,
    icon: "notebook",
  },
  {
    name: "Learn something new",
    description: "Spend 20 minutes learning a new skill or topic",
    category: "MENTAL",
    pointsReward: 35,
    proofRequired: false,
    icon: "lightbulb",
  },
  // WELLNESS
  {
    name: "Drink 2L of water",
    description: "Stay hydrated throughout the day",
    category: "WELLNESS",
    pointsReward: 20,
    proofRequired: false,
    icon: "droplets",
  },
  {
    name: "Sleep 8 hours",
    description: "Get a full night's rest",
    category: "WELLNESS",
    pointsReward: 30,
    proofRequired: false,
    icon: "moon",
  },
  {
    name: "Eat a healthy meal",
    description: "Prepare or eat a nutritious, whole-food meal",
    category: "WELLNESS",
    pointsReward: 25,
    proofRequired: false,
    icon: "salad",
  },
  {
    name: "No social media before noon",
    description: "Avoid social media apps until after midday",
    category: "WELLNESS",
    pointsReward: 40,
    proofRequired: false,
    icon: "phone-off",
  },
  // CREATIVE
  {
    name: "Draw or sketch",
    description: "Spend at least 20 minutes drawing or sketching",
    category: "CREATIVE",
    pointsReward: 30,
    proofRequired: false,
    icon: "pencil",
  },
  {
    name: "Play an instrument",
    description: "Practice an instrument for at least 20 minutes",
    category: "CREATIVE",
    pointsReward: 35,
    proofRequired: false,
    icon: "music",
  },
  {
    name: "Write creatively",
    description: "Work on a story, poem, or any creative writing",
    category: "CREATIVE",
    pointsReward: 30,
    proofRequired: false,
    icon: "pen-line",
  },
  {
    name: "Cook a new recipe",
    description: "Try cooking something you've never made before",
    category: "CREATIVE",
    pointsReward: 35,
    proofRequired: true,
    icon: "chef-hat",
  },
];
