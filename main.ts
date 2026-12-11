import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildRecipe(): string {
  const lines = [
    "Miso-Honey Glazed Salmon",
    "============================",
    "",
    "A restaurant-style glazed salmon that tastes like it came from a",
    "white-tablecloth kitchen, made at home with just three ingredients.",
    "The miso brings deep savoury umami, the honey caramelises into a",
    "lacquered shine, and the salmon stays silky inside.",
    "",
    "Ingredients (serves 2)",
    "-----------------------",
    "1. Salmon fillets, skin on — 2 fillets (about 180 g each)",
    "2. White miso paste — 2 tablespoons",
    "3. Runny honey — 1 tablespoon",
    "",
    "Method",
    "------",
    "1. Whisk the miso and honey together in a small bowl until smooth",
    "   and glossy. Pat the salmon fillets dry with kitchen paper.",
    "2. Spread the glaze thickly over the top and sides of each fillet.",
    "   Leave to sit for 10 minutes so the flavours sink in.",
    "3. Heat a dry non-stick pan over medium heat. Lay the fillets in",
    "   skin-side down and cook for 3 minutes, until the skin crisps.",
    "4. Flip carefully, spoon any glaze from the pan over the top, and",
    "   cook for 2 more minutes until the glaze bubbles and darkens to",
    "   a deep amber and the centre is just opaque.",
    "5. Rest for 2 minutes, then serve skin-side up so the glaze shines.",
    "",
    "Serving note",
    "------------",
    "Serve with plain steamed rice or a simple green salad — the glaze",
    "is rich enough that the plate needs nothing else. A squeeze of",
    "lemon is optional, but the dish is complete exactly as written.",
    "",
  ];
  return lines.join("\n");
}

function writeEntry(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = writeEntry(outDir, buildRecipe());
console.log(`Wrote ${target}`);
