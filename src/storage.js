/**
 * LocalStorage persistence for progress, custom cards, theme, and bookmarked questions.
 */

const KEYS = {
  PROGRESS: "ca_recall_progress_v2",
  CUSTOM_CARDS: "ca_recall_custom_cards_v2",
  BOOKMARKS: "ca_recall_bookmarks_v2",
  THEME: "ca_recall_theme_v2",
  GUIDE_SEEN: "ca_recall_guide_seen_v2",
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const loadProgressMap = () => readJSON(KEYS.PROGRESS, {});
export const saveProgressMap = (map) => localStorage.setItem(KEYS.PROGRESS, JSON.stringify(map));

export const loadCustomCards = () => readJSON(KEYS.CUSTOM_CARDS, []);
export const saveCustomCards = (cards) => localStorage.setItem(KEYS.CUSTOM_CARDS, JSON.stringify(cards));

export const loadBookmarks = () => new Set(readJSON(KEYS.BOOKMARKS, []));
export const saveBookmarks = (set) => localStorage.setItem(KEYS.BOOKMARKS, JSON.stringify([...set]));

export function loadTheme() {
  const saved = localStorage.getItem(KEYS.THEME);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function saveTheme(theme) {
  localStorage.setItem(KEYS.THEME, theme);
}

export const hasSeenGuide = () => localStorage.getItem(KEYS.GUIDE_SEEN) === "1";
export const markGuideSeen = () => localStorage.setItem(KEYS.GUIDE_SEEN, "1");

export function exportBackupPayload() {
  return JSON.stringify(
    {
      version: 2,
      exportedAt: new Date().toISOString(),
      progress: loadProgressMap(),
      customCards: loadCustomCards(),
      bookmarks: [...loadBookmarks()],
    },
    null,
    2
  );
}

export function importBackupPayload(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("Invalid backup file format.");
  }
  if (parsed.progress && typeof parsed.progress === "object") {
    saveProgressMap(parsed.progress);
  }
  if (Array.isArray(parsed.customCards)) {
    saveCustomCards(parsed.customCards);
  }
  if (Array.isArray(parsed.bookmarks)) {
    saveBookmarks(new Set(parsed.bookmarks));
  }
}
