// Boost X entry for make.fun (Node 22, standard library only).
// The entry itself is the four quote posts listed in POSTS.json; this
// program simply copies that file to the output directory and exits 0.
// Nothing it writes is scored; the house reads the posts from X.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (error) {
  console.error(`Could not copy POSTS.json: ${(error as Error).message}`);
  process.exit(1);
}
