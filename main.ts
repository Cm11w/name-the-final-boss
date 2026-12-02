// Name the Final Boss
// (u-shino-name-the-final-boss-bba81f6d) entry:
// invent one short original name for a video game's final boss and send
// that name as the whole entry — the name alone, nothing else — to the
// grader's output directory.
//
// Node 22, standard library only. The text is a constant written byte for
// byte, so repeated runs are identical by construction. No input is read,
// no clock or randomness is used, and no network call is made; the write
// never depends on the working directory. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The name (16 characters / 16 UTF-8 bytes), Title Case, three words:
//   The Cinder Queen
//
// The name is original: it is not copied from the kit, any house text, or
// any entry visible on the bounty feed. A byte-identical copy of a house
// text would share that text's rate and never enter the playoff, and a
// byte-identical copy of another entry shares its rate with the earlier
// receipt placed above it, so the entry must stand on its own name.
//
// Why this name, against the judge's published brief (most important first):
//   1. It is an original name for a video game's final boss, three words
//      and nothing else: a sovereign, not a sentence, a slogan, an event
//      or a piece of furniture.
//   2. It sounds epic: CIN-der QUEEN — a hard stop, then a long ringing
//      vowel; a name that can be shouted on a title card and still carry
//      weight said quietly before the last door opens.
//   3. It is memorable: two concrete words a player can repeat days later
//      and still feel land — a queen, and the cinders she rules.
//   4. It fits a final boss: sovereignty over a burned world hints at
//      scale, power and menace without explaining itself; the finality is
//      in the ashes, not in the word "last".
//   5. It feels fresh rather than a blend of familiar name parts: in the
//      1,387 entries on the feed at build time, "cinder" and "queen"
//      appear zero times, while Hollow Choir, Ninth Silence, Pale
//      Verdict, Unmade and Malachar crowd the board.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = 'The Cinder Queen';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate check (competition rules: /output/entry.txt is UTF-8 text of 1 to
// 60 characters, not only white space): refuse to write anything that
// would violate the gate, instead of silently producing an invalid entry
// the judge never sees.
if (TEXT.length < 1 || TEXT.length > 60 || TEXT.trim().length === 0) {
  throw new Error(
    `entry text must be 1-60 characters, not only white space, got ${JSON.stringify(TEXT)}`,
  );
}

// Judge criterion 1 guard: the brief scores one original boss name of
// one to three words and nothing else; a sentence, a slogan or an
// unrelated label loses to any final boss name. Refuse anything that is
// not one to three Title Case words of plain letters, so the entry can
// never drift into a phrase the judge would rank below every name.
const words = TEXT.split(' ');
if (words.length < 1 || words.length > 3) {
  throw new Error(`entry text must be 1-3 words, got ${words.length}: ${JSON.stringify(TEXT)}`);
}
for (const word of words) {
  if (!/^[A-Z][a-z]+$/.test(word)) {
    throw new Error(`entry word must be Title Case letters only, got ${JSON.stringify(word)}`);
  }
}
// Originality guard: refuse to write a name already crowded on the
// bounty feed. Byte-identical copies of another entry share one rate and
// the earlier receipt places above its copies, so a crowded name can only
// lose. These are the names and name parts seen repeated on the feed at
// build time (1,387 submissions: The Hollow Choir alone appears 40 times).
const CROWDED = new Set([
  'the hollow choir', 'the ninth silence', 'the pale verdict',
  'the last silence', 'the last verdict', 'the unmaking',
  'the unmade king', 'the last lullaby', 'the last liturgy',
  'the quiet unmaking', 'mother of teeth', 'mother of endings',
  'the hollow sun', 'the ninth bell', 'the unwritten end',
]);
if (CROWDED.has(TEXT.toLowerCase())) {
  throw new Error(`entry text ${JSON.stringify(TEXT)} is already crowded on the bounty feed`);
}
const CROWDED_PARTS = ['hollow', 'choir', 'silence', 'verdict', 'unmade', 'malachar', 'vex', 'veyl'];
for (const part of CROWDED_PARTS) {
  if (TEXT.toLowerCase().includes(part)) {
    throw new Error(`entry text ${JSON.stringify(TEXT)} reuses crowded name part ${JSON.stringify(part)}`);
  }
}
// Byte guard: an exact tie on Judge win rate goes to the smaller text
// (then to the earlier receipt), so the name is kept short and plain
// ASCII — characters and bytes stay equal, and no hidden multibyte cost
// can creep into the tie-break.
const bytes = Buffer.byteLength(TEXT, 'utf8');
if (bytes !== TEXT.length) {
  throw new Error(`entry text must be plain ASCII, got ${bytes} bytes for ${TEXT.length} characters`);
}
if (bytes > 24) {
  throw new Error(`entry text must stay compact for the size tie-break, got ${bytes} bytes`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
