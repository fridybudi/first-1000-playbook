// first-1000-playbook: a realistic 7-day plan to a first $1,000 with an AI agent.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sentence =
  'Days 1-2: agent lists 30 local dentists/clinics with dead Google profiles, audits each, drafts a one-page fix list + 3 sample review replies. Day 3: you DM/email owners: "$99 flat — profile, photos, hours fixed and 20 reviews answered in 48h; half now via Stripe link." Expect 2-3 yeses. Days 4-6: agent writes edits, captions, FAQ posts; you approve, send proof screenshots, collect balances Day 7. Upsell the happiest client $250/mo for weekly posts/replies. Start cost: $0-20 (existing AI, free email). Honest math: $450-800 typical; $1,000 only with 4 clients or one upsell — volume, not magic.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${sentence}\n`, 'utf8');
console.log(`first-1000-playbook: entry.txt written (${sentence.length}/900 characters)`);
