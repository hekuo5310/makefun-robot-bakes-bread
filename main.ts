// One Image: A Friendly Robot Trying to Bake Bread.
// Stages the bundled 1024x1024 entry.png: a flour-dusted kitchen robot
// proudly holding a hilariously lopsided sourdough loaf, chef hat
// slipping over one eye, flour handprints on its round belly.
// Square 1024x1024, under the 1 MiB cap after palette quantisation.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourceImage = join(sourceDir, 'entry.png');

if (!existsSync(sourceImage)) {
  throw new Error(`entry image missing: ${sourceImage}`);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, join(outputDir, 'entry.png'));
