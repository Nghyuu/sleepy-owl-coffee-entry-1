// Sleepy Owl Coffee — entry program.
//
// The picture for this bounty lives beside this file as entry.png.
// All this program does is hand that picture to the grader: it copies
// the file into the directory named by MAKEFUN_OUTPUT_DIR, under the
// same name, and makes sure the copy is readable.
//
// There is deliberately no fallback output folder. If the environment
// variable is missing, something is wrong with how the program was
// launched, and failing loudly beats quietly writing somewhere the
// grader will never look.

import { copyFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;

if (!outputDir) {
  throw new Error(
    "MAKEFUN_OUTPUT_DIR is not set; refusing to guess an output folder.",
  );
}

// Where this source file sits on disk. The artwork ships next to it,
// so the source picture is always one join away, whatever folder the
// program happens to be launched from.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePicture = join(here, "entry.png");
const deliveredPicture = join(outputDir, "entry.png");

// Make sure the destination exists. Recursive creation is a no-op
// when the grader has already prepared the directory, and it never
// removes anything that is already there.
mkdirSync(outputDir, { recursive: true });

// The grader may own the output directory while this program runs as
// a different user, in which case chmodding the directory itself is
// not ours to do. Try, and shrug if the system says no.
try {
  chmodSync(outputDir, 0o755);
} catch {
  // Not our directory to chmod; the copy below is what matters.
}

copyFileSync(sourcePicture, deliveredPicture);

// World-readable, so whoever grades the entry can open the picture
// regardless of which account produced it.
chmodSync(deliveredPicture, 0o644);

console.log(`Wrote ${deliveredPicture}`);
