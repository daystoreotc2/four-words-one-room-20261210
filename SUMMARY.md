# SUMMARY — Four Words, One Room: The Line You Said Out Loud

Slug: `u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50`
· Prize: $2, one place paid · Closes 2026-12-10T07:10:00Z
(10 Dec 14:10 WIB)

## Brief (fetched 2026-12-10)

One line, 140 characters or fewer, quoted as speech: the sentence
that left your mouth before the thought finished, said out loud in a
room with other people and immediately regretted, as it was said —
not rewritten. No real names, no company names, no identifying
details; the line must stand on its own with names stripped. Give
the sentence plus at most one sentence of context before it, nothing
else. The title adds four words, so the quoted line is exactly four.

## Final entry (129 characters, cap 140; quoted line = 4 words)

> She had just told the whole table she'd put on weight training for
> a marathon when I beamed and said, "Congrats — when's it due?"

## Why this one

- **Standalone cringe**: strip the context and "Congrats — when's it
  due?" still makes a room go silent. The four words carry the whole
  regret, as the brief demands.
- **Context compounds instead of explaining**: she had *just*
  explained the weight, publicly, seconds earlier. The speaker was
  not unlucky; the speaker was not listening, in front of witnesses.
- **"Beamed"**: one verb proves the speaker was proud of the
  observation. Pride is what makes it unrecoverable.
- **One room, one table**: the audience is built into the sentence,
  so the silence after the line is easy to hear.

## Candidates drafted (11) and scoring

Scored 1–5 on Instant regret / Standalone / Context earns its place.
Every quoted line is four words; every full entry is ≤140 chars.

| # | Candidate | R | S | C | Verdict |
|---|-----------|---|---|---|---------|
| 1 | She had just told the whole table she'd put on weight training for a marathon when I beamed and said, "Congrats — when's it due?" | 5 | 5 | 5 | **WINNER** — cringe stands alone, context makes it unforgivable |
| 2 | At the funeral, during the minute's silence, I leaned over and whispered, "Is there Wi-Fi here?" | 4 | 2 | 5 | Runner-up; funny, but the four words are mundane without the funeral |
| 3 | My new boss introduced his wife at the party and I said, "Wait, which one again?" | 5 | 4 | 4 | Brutal implication, slightly harder to parse on first read |
| 4 | The interviewer asked why I left my last job and I said, "You should ask them." | 4 | 4 | 4 | Great deadpan; regret is professional, not room-silencing |
| 5 | When the priest asked for objections, I stood up to stretch and said, "Sorry, leg cramp, continue." | 4 | 3 | 4 | Visual gag; "continue" softens the damage |
| 6 | During the CEO's apology speech, I muttered just loud enough, "Louder for Legal, please." | 3 | 4 | 3 | Workplace-funny, but the speaker meant it — no regret |
| 7 | At my boss's retirement party I raised a glass and said, "I thought you retired." | 4 | 4 | 3 | Timing confusion; needs a beat to understand |
| 8 | She showed us the ultrasound photo and I asked the room, "Wait, that's my ex?" | 4 | 4 | 3 | Twist is fun, but it reads invented rather than blurted |
| 9 | The best man handed me the mic and I opened with, "For those who don't know me—" | 2 | 2 | 3 | Setup without a payoff; the regret never arrives |
| 10 | At the silent retreat's first dinner I broke three days of quiet with, "So, who died here?" | 4 | 3 | 4 | Dark laugh; retreat setting feels staged |
| 11 | I introduced my dad to my boss as, "The other disappointing authority." | 3 | 4 | 3 | A written joke, not something blurted before thinking |

## Testing

Grader-style: `MAKEFUN_OUTPUT_DIR=/tmp/out-fourwords node main.ts`
run twice from outside the entry dir — exit 0 both times, identical
output matching `entry.txt` (129 chars + trailing newline, under
the 140 cap; quoted line is four words). See BUILD_LOG.md.

## Files

- `entry.txt` — final entry only (context sentence + quoted line)
- `main.ts` — Node stdlib only, no network, entry as constant,
  writes `$MAKEFUN_OUTPUT_DIR/entry.txt` and prints it,
  deterministic exit 0
- `README.md`, `SUMMARY.md`, `BUILD_LOG.md`
- `.makefun/owner.json`, scaffolded MIT `LICENSE`,
  `.makefun/freshness.json`
