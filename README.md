# CA Recall v2.0 (`ca-recall`)

An offline-first **CA Intermediate (ICAI New Scheme)** revision platform featuring **modular per-paper deep flashcards (70 starter cards, built to scale to 500+)**, an **ICAI-style Question Bank** (MCQs + Case-Study Descriptive questions), a **Section/SA Rapid-Fire Drill**, a transparent **SM-2 Spaced Repetition engine**, and **Light/Dark Mode**.

Zero build steps—runs locally or deploys directly to **GitHub Pages**.

## What's Inside

- **Modular Per-Paper Decks (7 Subject Files — Drop-in Ready for 500+ Cards):**
  - **Paper 1:** Advanced Accounting (AS 2, 9, 10, 11, 12, 16, 19, 22, 26, 29)
  - **Paper 2:** Corporate & Other Laws (Companies Act 2013 + NI Act Sec 138)
  - **Paper 3A:** Income-tax Law (FY 2025-26 / 2026-27 New Regime, Sec 87A, Residential Status, HRA, Capital Gains, TDS, ITR & Advance Tax)
  - **Paper 3B:** Goods & Services Tax (Supply, RCM, Composition, Time/Value of Supply, ITC Sec 16/17(5)/49, Return Due Dates, Sec 50 Interest)
  - **Paper 4:** Cost & Management Accounting (EOQ, ABC, Halsey/Rowan, Process, Marginal, Standard, Budgets, Joint Products, Reconciliation)
  - **Paper 5:** Auditing & Ethics (`src/data/p5_audit.js`)
  - **Paper 6:** Financial Management & Strategic Management (`src/data/p6_fmsm.js`)
  - Every card includes **Core Provision**, **Deep Dive (Exceptions / Formula / Worked Example)**, **Common Exam Trap**, and **1-Line Memory Cue**.
- **ICAI-Style Question Bank (24 Questions):** Filter by Paper, Difficulty (`Foundation`, `Exam-Level`, `Tricky`), and Type (`MCQ` or `Case Study / Descriptive`) with instant explanations, ICAI **Provision → Analysis → Conclusion** model answers, and bookmarks.
- **Transparent SM-2 Engine:** Live next-review interval previews right on each rating button (`Again`, `Hard`, `Good`, `Easy`), card mastery badges (`New`, `Learning`, `Review`, `Mastered`), and an in-app **How It Works** guide.
- **Light & Dark Theme:** Auto-detects system preference with a 1-click toggle saved to `localStorage`.

## Quick Start

```bash
git clone https://github.com/<your-username>/ca-recall.git
cd ca-recall
python3 -m http.server 8080
# Open http://localhost:8080
```

### Run Unit Tests (Node.js 18+)

```bash
npm test
```

## License

MIT

## Adding More Cards Later (1-File Drop-In)

To expand the app to 500+ cards without touching any app code, simply upload/replace **`src/addon_cards.js`** inside the `src/` folder on GitHub. Export your extra flashcards in `ADDON_CARDS` and extra exam questions in `ADDON_QUESTIONS`—CA Recall automatically loads and deduplicates them on startup.
