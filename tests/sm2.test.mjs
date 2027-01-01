import assert from "node:assert/strict";
import test from "node:test";
import { PAPERS, SEED_CARDS } from "../src/data/decks.js";
import { QUESTION_BANK } from "../src/data/questionBank.js";
import {
  RATING,
  createInitialProgress,
  getMasteryLabel,
  isDue,
  previewIntervals,
  scheduleReview,
} from "../src/sm2.js";

test("SM-2 progression, mastery labels, and interval previews", () => {
  const d0 = new Date("2027-01-01T10:00:00Z");
  let p = createInitialProgress("as-2", d0);
  assert.equal(getMasteryLabel(p), "New");
  assert.equal(isDue(p, d0), true);

  const prev = previewIntervals(p, d0);
  assert.equal(prev[RATING.AGAIN], "Re-queue");
  assert.equal(prev[RATING.GOOD], "1d");
  assert.equal(prev[RATING.EASY], "4d");

  p = scheduleReview(p, RATING.GOOD, d0);
  assert.equal(p.intervalDays, 1);
  assert.equal(getMasteryLabel(p), "Learning");

  p = scheduleReview(p, RATING.GOOD, new Date("2027-01-02T10:00:00Z"));
  assert.equal(p.intervalDays, 6);
  assert.equal(getMasteryLabel(p), "Review");

  p = scheduleReview(p, RATING.EASY, new Date("2027-01-08T10:00:00Z"));
  assert.equal(p.intervalDays, 20);

  p = scheduleReview(p, RATING.GOOD, new Date("2027-01-28T10:00:00Z"));
  assert.ok(p.intervalDays >= 21);
  assert.equal(getMasteryLabel(p), "Mastered");
});

test("70 deep flashcards cover all 7 CA Inter papers with structured fields", () => {
  assert.equal(SEED_CARDS.length, 70);
  const paperIds = new Set(PAPERS.map((p) => p.id));
  for (const required of ["as", "law", "it", "gst", "cost", "audit", "fmsm"]) {
    assert.equal(paperIds.has(required), true);
    assert.equal(SEED_CARDS.filter((c) => c.paper === required).length, 10);
  }
  const ids = SEED_CARDS.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const c of SEED_CARDS) {
    assert.ok(c.provision.length > 20, `Short provision on ${c.id}`);
    assert.ok(c.deepDive.length > 60, `Short deepDive on ${c.id}`);
    assert.ok(c.examTrap.length > 20, `Missing examTrap on ${c.id}`);
  }
});

test("Question Bank contains 24 valid MCQs and Case-Study questions", () => {
  assert.equal(QUESTION_BANK.length, 24);
  const mcqs = QUESTION_BANK.filter((q) => q.type === "mcq");
  const desc = QUESTION_BANK.filter((q) => q.type === "descriptive");
  assert.equal(mcqs.length, 12);
  assert.equal(desc.length, 12);
  for (const m of mcqs) {
    assert.equal(m.options.length, 4);
    assert.ok(m.answerIndex >= 0 && m.answerIndex < 4);
  }
  for (const d of desc) {
    assert.ok(d.modelAnswer.provision && d.modelAnswer.analysis && d.modelAnswer.conclusion);
  }
});

test("SM-2 rejects invalid ratings and respects 1.3 ease floor", () => {
  const d0 = new Date("2027-01-01T10:00:00Z");
  let p = createInitialProgress("edge-1", d0);
  assert.throws(() => scheduleReview(p, 2, d0));
  assert.throws(() => scheduleReview(p, 99, d0));
  for (let i = 0; i < 15; i++) {
    p = scheduleReview(p, RATING.AGAIN, d0);
  }
  assert.equal(p.easeFactor, 1.3);
  assert.equal(p.repetitions, 0);
  assert.equal(p.intervalDays, 1);
});

test("All 7 modular deck files import cleanly with zero empty fields", () => {
  for (const c of SEED_CARDS) {
    assert.ok(c.id && c.paper && c.code && c.topic && c.front, `Missing core field in ${c.id}`);
    assert.ok(c.provision && c.deepDive && c.examTrap && c.keyCue, `Missing deep field in ${c.id}`);
  }
});

import { loadAllContent, mergeById } from "../src/data/loader.js";

test("Drop-in src/addon_cards.js loads cleanly and mergeById deduplicates overrides", async () => {
  const { cards, questions } = await loadAllContent();
  assert.ok(cards.length >= 70);
  assert.ok(questions.length >= 24);

  const merged = mergeById(
    [{ id: "c1", topic: "Old" }, { id: "c2", topic: "Keep" }],
    [{ id: "c1", topic: "Updated" }, { id: "c3", topic: "New" }]
  );
  assert.equal(merged.length, 3);
  assert.equal(merged.find((x) => x.id === "c1").topic, "Updated");
});
