// Anchor: makefun anchor 94b801f5958e99caf6ea02444076de3908224abf round 34443576
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `Toasted Tomato-Peanut Ramen
1 pack 3-min chicken instant noodles (85g); 350ml water; 1 tsp neutral oil; 1 tsp tomato paste; 1 tbsp smooth peanut butter; 50g cooked shredded chicken; 60g frozen peas; 1 large egg, beaten with a fork; 2 tsp lime juice; 1/4 tsp chilli flakes; 10g sliced spring onion.
1. In a small saucepan, fry oil and tomato paste over medium-low heat 1 min; add chilli for 10 sec. Stir in water, peanut butter and half the seasoning; bring to a boil on high.
2. Add chicken and peas; boil 2 min. Add noodles; simmer on medium 2 min 30 sec, loosening with a fork.
3. Stir in egg; simmer 30 sec, stirring until set and chicken is steaming hot. Turn off heat; stir in lime. Pour into a bowl; top with spring onion.
Variations: replace chicken with 50g firm tofu; replace peas with 60g frozen sweetcorn.
Tips: whisk peanut butter smooth for creamy broth; reserve remaining seasoning to prevent oversalting; serve immediately to keep noodles springy.`;

// Self-check before writing.
const bytes = new TextEncoder().encode(RECIPE);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
if (decoded !== RECIPE) throw new Error("UTF-8 round-trip failed");
const n = [...RECIPE].length;
if (n < 1 || n > 1000) throw new Error(`character count ${n} out of range 1-1000`);
if (RECIPE.trim().length === 0) throw new Error("recipe is only whitespace");
if (RECIPE !== RECIPE.trim()) throw new Error("recipe must not start or end with whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);

const writtenBytes = readFileSync("/output/entry.txt");
if (!writtenBytes.equals(bytes)) throw new Error("written bytes do not match recipe");
const written = new TextDecoder("utf-8", { fatal: true }).decode(writtenBytes);
if (written !== RECIPE) throw new Error("written file does not match recipe");
console.log(`PASS: ${n} characters; valid UTF-8`);
