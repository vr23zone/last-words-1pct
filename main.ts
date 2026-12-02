import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — one line, 1 to 200 characters, spoken by
// a phone battery at 1% to its owner just before the screen goes black.
//
// Final pick after scoring three candidates against the judge's
// brief (battery-voiced last words first, then first-read laugh,
// then painfully true, then freshness):
//  - the group-chat draft above ("typing…" as the last thing it
//    carries) was fresh but passive — the battery only begs;
//  - a nightstand farewell ("tell the charger I was faithful") was
//    poetic but leaned on the obvious goodbye the brief warns about;
//  - the winner below gives the battery agency and a revenge arc:
//    it warned its owner at 20%, 10% and 5%, was ignored every time,
//    and chooses the single most painful screen moment to go black —
//    the instant the ride driver's plate number loads, a loss every
//    reader has lived. Petty, specific, quotable, and unmistakably
//    a dying battery speaking to its owner.
const LAST_WORDS: string =
  "You ignored me at 20%, 10% and 5%, so I'm going black right as your driver's plate number loads — we both knew this was coming.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_WORDS, "utf8");
console.log(`wrote ${LAST_WORDS.length} chars`);
