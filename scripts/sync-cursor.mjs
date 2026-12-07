// Copies the skills and the icon into Cursor's plugin folder. Cursor installs
// plugins/chromatic-cursor on its own and cannot read files outside it, so it
// carries a copy. The source of truth is plugins/chromatic/agent-plugin; CI
// fails when the copy differs. Run `npm run sync-cursor` after changing a skill.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const source = 'plugins/chromatic/agent-plugin';
const cursor = 'plugins/chromatic-cursor';

rmSync(`${cursor}/skills`, { recursive: true, force: true });
cpSync(`${source}/skills`, `${cursor}/skills`, { recursive: true });
mkdirSync(`${cursor}/assets`, { recursive: true });
cpSync(`${source}/assets/icon.png`, `${cursor}/assets/icon.png`);
console.log(`${cursor}: skills and icon copied from ${source}`);
