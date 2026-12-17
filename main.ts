// The Cold-Email Subject Line Formula — candidate process
//
// Gate: /output/entry.txt must be UTF-8, 1-280 chars, not only whitespace.
// Task: one reusable fill-in subject-line formula plus one filled example,
// under 40 words total. Judge weighs, in order: (1) on-subject formula +
// filled example under 40 words, (2) practicality — a busy stranger would
// actually open the example, clear at a glance, no spam gimmicks,
// (3) specificity — concrete recipient/offer details, real specifics in
// the example, (4) reusability — obvious, few slots, works for another
// recipient/offer/sender, (5) craft — natural, compact, readable
// placeholders, example follows the formula exactly. Cleverness alone
// does not count; brevity only as far as it aids understanding.
//
// Candidates (25, five families). Each is formula / filled example:
//
// Family A — spotted problem + peer proof:
//  A1. [Specific problem you noticed] — [similar company] [measurable
//      result] in [time]? / Your checkout forces signup — Bloom & Co
//      cut abandonment 18% in 3 weeks?
//  A2. [Problem on their site]: [peer] fixed it, [metric change]? /
//      Your pricing page hides annual plans: Northwind fixed it,
//      trial starts +22%?
//  A3. Noticed [specific leak] — want [peer]'s [number] fix? / Noticed
//      your demo form asks 11 fields — want Fernly's 31% fix?
//  A4. [Their broken step] is costing [metric] — [peer] proved it? /
//      Forced signup is costing checkouts — Bloom & Co proved it?
//  A5. Saw [specific issue] at [company] — [result] possible? / Saw
//      4-second load times at Acme — 19% more trials possible?
//
// Family B — name + peer result + low-friction ask:
//  B1. [Name], [peer] cut [metric] [number] — want their playbook? /
//      Maya, Bloom & Co cut cart abandonment 18% — want their playbook?
//  B2. [Name], how [peer] got [result] without [pain]? / Maya, how
//      Bloom & Co got 18% fewer abandoned carts without discounts?
//  B3. [Peer] did [result], [Name] — worth a look? / Bloom & Co cut
//      abandonment 18%, Maya — worth a look?
//  B4. For [team] at [company]: [peer]'s [number] [metric] win / For
//      growth at Acme: Bloom & Co's 18% abandonment win
//  B5. [Name] — [number] [metric] lift, [time], no [pain]? / Maya —
//      18% checkout lift, 3 weeks, no discounting?
//
// Family C — pain-point question:
//  C1. Still [painful manual task] at [company]? / Still reconciling
//      invoices by hand at Acme?
//  C2. Who owns [metric] at [company]? / Who owns cart abandonment
//      at Acme?
//  C3. [Pain] eating [hours] a week, [Name]? / Invoice chasing eating
//      6 hours a week, Maya?
//  C4. What if [metric] moved [number] this quarter? / What if cart
//      abandonment fell 18% this quarter?
//  C5. Is [specific step] supposed to [flaw]? / Is your checkout
//      supposed to require an account?
//
// Family D — trigger event + relevant idea:
//  D1. Saw [trigger] — idea for [goal]? / Saw you opened the Austin
//      store — idea for first-month footfall?
//  D2. Congrats on [milestone] — [specific next problem]? / Congrats
//      on the Series A — hiring 20 reps without drowning onboarding?
//  D3. [Trigger] usually breaks [process] — fixed yours? / New stores
//      usually break stock counts — fixed yours?
//  D4. After [event], [peer] did [result] — relevant? / After their
//      relaunch, Bloom & Co cut abandonment 18% — relevant?
//  D5. Your [new thing] + [proven tactic] = [result]? / Your new
//      Austin store + local pickup ads = 300 first orders?
//
// Family E — number / timeframe / offer first:
//  E1. [Result] in [time] for [team type]? / 18% fewer abandoned
//      carts in 3 weeks for Shopify teams?
//  E2. [Number]-minute teardown of [their page]? / 4-minute teardown
//      of your checkout page?
//  E3. Free [specific asset] for [company]? / Free abandonment audit
//      for Acme's checkout?
//  E4. [Metric] [number], or I owe you [small stake]? / Abandonment
//      down 18%, or I owe you coffee?
//  E5. One change, [number] [metric] — [peer] did it / One change,
//      18% fewer abandoned carts — Bloom & Co did it
//
// Scoring the shortlist on the judge criteria (1-5 each):
// practicality / specificity / reusability / craft. All eight pass
// criterion 1 (formula + filled example, under 40 words).
//  A1 spotted problem + peer result  5/5/5/5 = 20
//  B1 name + peer + playbook         5/4/5/5 = 19
//  A3 noticed leak + number fix      4/5/4/4 = 17
//  C5 is-it-supposed-to flaw         4/5/4/4 = 17
//  E2 minute teardown of their page  4/4/5/4 = 17
//  D4 after event, peer result       4/4/4/4 = 16
//  B2 how peer got result, no pain   4/4/4/4 = 16
//  E1 result in time for team type   4/3/5/4 = 16
// Notes: C-family questions are openable but promise no proof, so a
// busy stranger can delete without missing anything concrete. E1/E3
// lead with a claim or "free", which reads as mass-blast spam. B1 is
// warm and reusable, but a first name is what every spammer merges in;
// it proves nothing about the recipient. A1's first slot forces the
// sender to name a real, checkable problem on the recipient's own
// site — the one detail a blast cannot fake — then pays it off with a
// named peer, a measured result, and a timeframe, all in one glance.
//
// Pairwise among the top five:
//  A1 vs B1: B1 asks less, but A1 proves homework before asking
//    anything; specificity is criterion 3 and practicality ties.
//    A1 wins.
//  A1 vs A3: A3's "31% fix" is vaguer than a named metric moving,
//    and "leak" is sender jargon. A1 wins.
//  A1 vs C5: C5 is a sharp hook with no payoff or proof attached;
//    A1 answers "why open?" inside the subject line. A1 wins.
//  A1 vs E2: E2 offers work, A1 offers evidence; evidence opens
//    first, and A1 needs no asset production to reuse. A1 wins.
//  B1 vs C5 (runner-up): B1's peer proof beats C5's bare question.
//
// Compression of the winner, three ways:
//  1. "Formula: [Specific problem you noticed at their company] —
//     [similar company] achieved [measurable result] in [timeframe]?
//     Example: Your checkout forces signup before payment — Bloom &
//     Co cut cart abandonment 18% in 3 weeks?" (223 chars, 34 words —
//     inside both caps, but the example subject alone runs long for
//     a glance and "achieved" is filler.)
//  2. "Formula: [Specific problem you noticed] — [similar company]
//     [measurable result] in [time]? Example: Your checkout forces
//     signup — Bloom & Co cut abandonment 18% in 3 weeks?"
//     (172 chars, 27 words — four obvious slots, example maps slot
//     for slot: problem, peer, result, time; the 72-char example
//     reads in one glance, no caps, no exclamation, no "free".)
//  3. "Formula: [Problem] → [peer]: [result]? Example: Checkout
//     forces signup → Bloom & Co: abandonment −18%?" (102 chars —
//     shorter, but the slots stop instructing: "problem" no longer
//     demands a spotted, specific one, the timeframe proof is gone,
//     and the arrow reads as a gimmick. Brevity past understanding.)
//  Version 2 shipped: it keeps every specific that earns the open
//  and drops only words that did not.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Gate limits, named so the shipped entry and any future revision are
// checked against the same numbers the header documents.
const MIN_CHARS = 1;
const MAX_CHARS = 280;
// Task limit: formula plus filled example under 40 words total.
const MAX_WORDS = 39;

const entry =
  "Formula: [Specific problem you noticed] — [similar company] " +
  "[measurable result] in [time]? Example: Your checkout forces " +
  "signup — Bloom & Co cut abandonment 18% in 3 weeks?";

/**
 * Validate a candidate against the gate and the task before writing:
 * 1-280 chars, not only whitespace, single line, under 40 words, and
 * structurally a formula plus a filled example — bracketed slots in
 * the formula half, none left unfilled in the example half.
 */
function validateEntry(candidate: string): void {
  if (candidate.length < MIN_CHARS || candidate.length > MAX_CHARS) {
    throw new Error(
      `entry length ${candidate.length} outside ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("entry must be a single line");
  }
  // Edge whitespace would waste gate characters and read as a typo in
  // a subject line; the entry starts on "Formula" and ends on "?".
  if (candidate !== candidate.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const words = candidate.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, task allows under 40`);
  }
  const marker = " Example: ";
  const splitAt = candidate.indexOf(marker);
  if (!candidate.startsWith("Formula: ") || splitAt < 0) {
    throw new Error("entry must be 'Formula: ... Example: ...'");
  }
  const formula = candidate.slice(0, splitAt);
  const example = candidate.slice(splitAt + marker.length);
  const slots = formula.match(/\[[^\]]+\]/g) ?? [];
  if (slots.length < 2 || slots.length > 5) {
    throw new Error(`formula has ${slots.length} slots, want 2-5 obvious ones`);
  }
  if (/[[\]]/.test(example)) {
    throw new Error("example still contains unfilled placeholder brackets");
  }
  // The example must carry a concrete number: specificity is what
  // separates a spotted problem with proof from a generic claim.
  if (!/\d/.test(example)) {
    throw new Error("example has no concrete number");
  }
}

/**
 * Write the validated entry as UTF-8 with a single trailing newline.
 * Deterministic by construction: no randomness, clock, or network,
 * so repeated runs produce byte-identical entry.txt.
 */
function writeEntry(candidate: string): string {
  validateEntry(candidate);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, candidate + "\n", "utf8");
  return outputPath;
}

const outputPath = writeEntry(entry);
console.log(`wrote ${entry.length} chars to ${outputPath}`);
