// Cold brew concentrate recipe writer.
// The judge reads exactly one short text; every character earns its place
// by carrying a number, a step, or the anti-bitterness secret.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Jar: 120g coarse coffee (breadcrumb) + 600g water (1:5); stir till " +
  "wet. Cover, steep 14h, 20C. Paper-filter; secret: never squeeze " +
  "grounds (bitter). Dilute 1:2 in water over ice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
console.log("chars:", [...recipe].length);
