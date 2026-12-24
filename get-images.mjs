// Downloads a different public-domain photo for each spot. It never replaces a file you already have.
import { existsSync, mkdirSync, writeFileSync, appendFileSync } from "node:fs";
const wanted = {
  "screening-room": "vintage film reel", "listening-deck": "vinyl record player", cinema: "old movie theater", library: "antique library books",
  "flight-1": "school desk notebook", "flight-2": "robot arduino", "flight-3": "fountain pen poetry", "flight-4": "chemistry laboratory glassware",
  "flight-5": "mangrove roots", "flight-6": "united nations assembly hall", "flight-7": "theatre stage curtain", "flight-8": "compass map",
  "strip-1": "old school building", "strip-2": "electronics circuit board", "strip-3": "handwritten letter", "strip-4": "science experiment",
  "strip-5": "mangrove forest", "strip-6": "telescope night sky",
  "news-space": "black hole", "news-sea": "mangrove aerial", "news-lab": "microscope",
};
mkdirSync("public/photos", { recursive: true });
for (const [name, q] of Object.entries(wanted)) {
  const file = `public/photos/${name}.jpg`;
  if (existsSync(file)) continue;
  try {
    const res = await fetch(`https://api.openverse.org/v1/images/?license=cc0,pdm&page_size=1&q=${encodeURIComponent(q)}`);
    const hit = (await res.json()).results[0];
    const img = await fetch(hit.thumbnail);
    if (!img.ok) throw new Error(img.status);
    writeFileSync(file, Buffer.from(await img.arrayBuffer()));
    appendFileSync("public/photos/CREDITS.txt", `${name}: ${hit.title} (${hit.license}) ${hit.foreign_landing_url}\n`);
    console.log("got", name);
  } catch { console.log("missed", name); }
  await new Promise((r) => setTimeout(r, 3500));
}
