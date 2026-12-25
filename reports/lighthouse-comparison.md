# Lighthouse comparison

Run Lighthouse against the baseline and final homepage separately using Chrome DevTools → Lighthouse (or Lighthouse CLI). Record the four category scores: Performance, Accessibility, Best Practices and SEO.

| Category | Before (enter actual score / 100) | After (enter actual score / 100) | Difference |
|---|---:|---:|---:|
| Performance | — | — | — |
| Accessibility | — | — | — |
| Best Practices | — | — | — |
| SEO | — | — | — |

**Important:** Scores depend on machine, browser version, network, cache and Lighthouse settings. No scores are invented in this template. Run at least 3 times with the same settings and compare median scores. Attach the Lighthouse report screenshots in `screenshots/before/` and `screenshots/after/`.

Suggested repeatable procedure:
1. Start baseline: `cd baseline` then `npx http-server . -p 5174`.
2. In Chrome, open `http://127.0.0.1:5174/`, DevTools → Lighthouse, select Mobile or Desktop and all four categories; Generate report; save screenshot/report.
3. Stop baseline and start final project using `npm run start` at port 5173.
4. Repeat using identical Lighthouse settings.
5. Copy the actual four scores into the table and explain meaningful changes.
