/**
 * Transparent SM-2 Spaced Repetition Engine.
 *
 * Quality ratings:
 *   1 = Again (reset repetitions, review again this session / tomorrow)
 *   3 = Hard  (slower interval growth, slight ease drop)
 *   4 = Good  (standard SM-2 progression: 1d -> 6d -> interval * ease)
 *   5 = Easy  (accelerated interval & ease boost)
 */

export const RATING = {
  AGAIN: 1,
  HARD: 3,
  GOOD: 4,
  EASY: 5,
};

export function createInitialProgress(cardId, now = new Date()) {
  return {
    cardId,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextReviewAt: now.toISOString(),
    lastReviewedAt: null,
  };
}

export function scheduleReview(progress, quality, now = new Date()) {
  if (![1, 3, 4, 5].includes(quality)) {
    throw new Error(`Unsupported quality rating: ${quality}`);
  }

  let { repetitions, intervalDays, easeFactor } = progress;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = quality === RATING.EASY ? 4 : 1;
    } else if (repetitions === 1) {
      intervalDays = quality === RATING.HARD ? 3 : quality === RATING.EASY ? 8 : 6;
    } else {
      const multiplier = quality === RATING.HARD ? 1.2 : easeFactor;
      intervalDays = Math.max(1, Math.round(intervalDays * multiplier));
      if (quality === RATING.EASY) {
        intervalDays = Math.round(intervalDays * 1.3);
      }
    }
    repetitions += 1;
  }

  const nextEase =
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  easeFactor = Number(Math.max(1.3, nextEase).toFixed(2));

  const nextDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  return {
    ...progress,
    repetitions,
    intervalDays,
    easeFactor,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: nextDate.toISOString(),
  };
}

export function previewIntervals(progress, now = new Date()) {
  return {
    [RATING.AGAIN]: "Re-queue",
    [RATING.HARD]: formatDays(scheduleReview(progress, RATING.HARD, now).intervalDays),
    [RATING.GOOD]: formatDays(scheduleReview(progress, RATING.GOOD, now).intervalDays),
    [RATING.EASY]: formatDays(scheduleReview(progress, RATING.EASY, now).intervalDays),
  };
}

export function formatDays(days) {
  if (days <= 1) return "1d";
  if (days < 30) return `${days}d`;
  const months = (days / 30).toFixed(1).replace(/\.0$/, "");
  return `${months}mo`;
}

export function getMasteryLabel(progress) {
  if (!progress || !progress.lastReviewedAt) return "New";
  if (progress.repetitions === 0) return "Relearning";
  if (progress.intervalDays < 6) return "Learning";
  if (progress.intervalDays < 21) return "Review";
  return "Mastered";
}

export function isDue(progress, now = new Date()) {
  if (!progress || !progress.nextReviewAt) return true;
  return new Date(progress.nextReviewAt).getTime() <= now.getTime();
}
