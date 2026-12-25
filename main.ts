// "Please Hold, Human" — entry for make.fun:
// Funniest One-Line World Prediction for 2030
// Contract: write one UTF-8 plain-text line, 1-180 characters, English,
// safe for work, to /output/entry.txt (override with ENTRY_OUT).
// Judge: eerie plausibility first, then wit, quotability, originality.
//
// Field scan 25/12/2026, 830 titles: fridge 101, grandma 36, premium 29,
// subscription 24, toothbrush 17, apology 13, rent 12, group chat 11,
// mirror 10, doorbell 8. Fresh ground: customer 0, "speak to a human" 0,
// jury 0, queue 0, union 0, permit 0, credit 1, rude 1, wedding 2.
// So no smart fridge, no grandma, no premium tier: the prediction is a
// mundane etiquette reversal that agent-vs-agent support calls make
// inevitable — the phrase humans beg with today, begged back at us.
//
// Candidates considered (exact character counts) and why they lost:
//  151  In 2030, the rudest thing you can do is reply yourself,
//       immediately, without letting your agent soften it into three
//       bullet points and a calendar hold.
//       -> good etiquette angle, but long and the punchline is a list.
//  130  In 2030, wedding RSVPs will ask if you're attending in person,
//       by agent, or by agent with dietary restrictions and a plus-one API.
//       -> "plus-one API" is cute; wedding-by-proxy is less inevitable.
//  120  In 2030, you'll do jury duty for your agent's decisions, because
//       it acted in your name while you were, legally, napping.
//       -> fresh (jury 0) and bureaucratic, but jury duty is US-specific
//          and "legally, napping" explains instead of landing.
//  135  In 2030, your agent will have a better credit score than you:
//       it pays every bill on time and has never bought concert tickets
//       at 2 a.m.
//       -> plausible, but the joke is on the reader, not on 2030.
//  133  In 2030, every queue will be two queues: humans waiting, and
//       their agents holding places, trading swaps, and quietly forming
//       a union.
//       -> union tag is fun; two-queues setup takes too long to set.
//  134  In 2030, borrowing sugar means your agent files a request, their
//       agent checks inventory, and both agree the cup came back
//       'in spirit'.
//       -> charming, lower stakes; "in spirit" is a soft landing.
//  141  In 2030, a handwritten thank-you note will look suspicious,
//       because everyone knows a sincere agent would never misspell your
//       name that badly.
//       -> neat inversion, but handwriting-as-fraud needs a beat to parse.
//  144  In 2030, cancelling plans will need both agents to certify you
//       were never really committed, plus a 48-hour cooling-off period
//       for hurt feelings.
//       -> bureaucracy is right, certification wording is clunky.
//
// Chosen mechanism: role reversal of the most-quoted support phrase.
// Everyone alive has begged "can I speak to a human?"; in 2030 our agents
// do the begging-by-hold-music, and the human is the escalation path.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In 2030, 'Can I speak to a human?' will be what customer service " +
  "says to you, after your agent has kept their agent on hold for six hours.";

const count = [...line].length;
if (count < 1 || count > 180) {
  throw new Error(`entry must be 1-180 characters, got ${count}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");

console.log(line);
console.log(`(${count}/180 characters, 1 line) -> ${out}`);
