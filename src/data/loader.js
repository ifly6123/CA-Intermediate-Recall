/**
 * Merges base decks/question bank with drop-in `src/addon_cards.js` and user custom cards.
 * Deduplicates by `id` (later entries override earlier ones).
 */

import { SEED_CARDS } from "./decks.js";
import { QUESTION_BANK } from "./questionBank.js";

export function mergeById(...lists) {
  const map = new Map();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (item && item.id) map.set(item.id, item);
    }
  }
  return [...map.values()];
}

export async function loadAllContent(customCards = []) {
  let addonCards = [];
  let addonQuestions = [];
  try {
    const mod = await import("../addon_cards.js");
    if (Array.isArray(mod.ADDON_CARDS)) addonCards = mod.ADDON_CARDS;
    if (Array.isArray(mod.ADDON_QUESTIONS)) addonQuestions = mod.ADDON_QUESTIONS;
  } catch {
    // Optional add-on file absent or unavailable; gracefully fall back to core decks.
  }

  return {
    cards: mergeById(SEED_CARDS, addonCards, customCards),
    questions: mergeById(QUESTION_BANK, addonQuestions),
    addonCount: addonCards.length,
  };
}
