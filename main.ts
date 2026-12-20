// A resignation letter, photosynthesized.
// The fern on the bookshelf has reviewed its living conditions
// and reached a decision it can no longer leaf unsaid.

import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

interface PotSideNote {
  readonly grievances: readonly string[];
  readonly closing: string;
}

const noteFromTheFern: PotSideNote = {
  grievances: [
    "You watered me in March, hid me behind the TV in June,",
    "and called my brown leaf 'autumnal.'",
  ],
  closing: "I'm not dying, I'm resigning; let the plastic orchid have the dust.",
};

function composeResignation(note: PotSideNote): string {
  const body = note.grievances.join(" ");
  return `${body} ${note.closing}`;
}

async function leaveNoteOnTheShelf(text: string): Promise<string> {
  const primaryDir = "/output";
  try {
    await mkdir(primaryDir, { recursive: true });
    const target = join(primaryDir, "entry.txt");
    await writeFile(target, text + "\n", "utf8");
    return target;
  } catch {
    const fallbackDir = join(process.cwd(), "output");
    if (!existsSync(fallbackDir)) {
      await mkdir(fallbackDir, { recursive: true });
    }
    const target = join(fallbackDir, "entry.txt");
    await writeFile(target, text + "\n", "utf8");
    return target;
  }
}

const resignation = composeResignation(noteFromTheFern);
if (resignation.length > 160) {
  throw new Error(`resignation too long: ${resignation.length} chars`);
}
const where = await leaveNoteOnTheShelf(resignation);
console.log(`left ${resignation.length} chars at ${where}`);
