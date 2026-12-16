// Save the Oversalted Soup — one rescue plan, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const plan: string[] = [
  "1. Ladle 5 cups (1.2 litres) of soup into a jar; chill it as a seasoned base for a future pot, so nothing is wasted.",
  "2. Stir in 3 cups hot water, a 400g tin of chopped tomatoes, and 1 cup frozen peas. Simmer 8 minutes.",
  "3. Add 1 tablespoon lemon juice or vinegar, 1 tablespoon olive oil, 1 teaspoon sugar, and 1 teaspoon dried herbs. Simmer 2 minutes; taste.",
  "4. Still harsh? Swap 1 more cup for hot water. Serve over plain rice or with unsalted bread.",
  "Why it works: dilution is the only real salt cut; acid, fat and sweetness rebalance the flavour.",
];

const target = process.env.OUTPUT_FILE ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, plan.join("\n") + "\n", "utf8");
