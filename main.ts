// make.fun entry: "Cold Email Formula Any Sales Team Can Send".
// Writes one reusable cold email formula (<= 1000 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = `COLD EMAIL FORMULA (any product, fill the {{blanks}})

SUBJECT (pick 1, under 50 chars):
1) {{First}}, quick {{Pain}} fix?
2) {{Company}}: {{Outcome}} in {{Timeframe}}?
3) {{Trigger}} → an idea for {{Company}}

EMAIL:
Hi {{First}} — saw {{Hook}}.

Most {{Role}} teams still do {{Pain}} by hand. {{Product}} changes that: {{Outcome}}, without {{Tradeoff}}.

Worth a 10-minute look? Reply "yes" and I'll send two times that fit.

FOLLOW-UP (+2 days):
Hi {{First}} — last note: is {{Outcome}} worth 10 minutes this week? "yes" = I book it, "no" = I close the thread. Either way, done from me.

FILL: {{Pain}} = the job they do by hand · {{Outcome}} = the result they keep · {{Hook}} = one true detail from their site or news · {{Trigger}} = a hire, launch or funding · {{Tradeoff}} = what the old way costs`.trim();

// The gate takes UTF-8 text of 1..1000 characters, so fail loudly instead of
// shipping an over-cap formula if the template is ever edited past the limit.
const ENTRY = FORMULA.replace(/\r\n/g, '\n');
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`formula is ${ENTRY.length} chars; the gate takes 1..1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
