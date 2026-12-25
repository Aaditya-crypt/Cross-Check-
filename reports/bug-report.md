# CROSSCHECK defect log

The following are three reproducible defects represented by the supplied baseline implementation in `baseline/`. They are fixed in the root (final) implementation. Severity is based on user impact and whether a core task is blocked.

| Bug ID | Page | Browser / device | Steps to reproduce (baseline) | Expected result | Actual result (baseline) | Severity | Fix in final build |
|---|---|---|---|---|---|---|---|
| BUG-001 | Fees | Chrome / 375px mobile | 1. Open Fees. 2. Set viewport to 375px. 3. Inspect the fee table and page width. | Table should remain usable on a phone without forcing the whole page wider than the viewport. | Wide table expands the document and clips/causes horizontal page scrolling. | High | Wrap table in a labelled, keyboard-focusable `.table-scroll` with `overflow-x:auto`; keep min table width inside the wrapper. |
| BUG-002 | Enquiry | Safari/WebKit / mobile | 1. Open Enquiry. 2. Compare text inputs, select and checkbox with Chrome. 3. Focus each control. | Controls should have consistent sizing, typography, borders and visible focus. | Browser-native control appearance and sizing differ. | Medium | Apply consistent font inheritance, `box-sizing`, control dimensions, borders and focus-visible styling; use `appearance:none` for select. |
| BUG-003 | All pages | Firefox / desktop + mobile keyboard | 1. Open any page. 2. Press Tab repeatedly. 3. Observe focus on links and controls. | Every interactive element must have a clear visible focus indicator and a skip-to-content path. | Default focus treatment is inconsistent/low visibility; keyboard users may lose their place. | Medium | Add a global high-contrast `:focus-visible` style and a visible-on-focus skip link. |

## Evidence and status

- Baseline source: `baseline/` (intentionally flawed test fixture).
- Fixed source: project root (the version served by `npm run start`).
- Screenshots are intentionally not fabricated. Capture baseline and fixed screenshots in your own browsers and save them as `screenshots/before/BUG-001.png`, etc. and `screenshots/after/BUG-001.png`, etc.
- Actual browser/device, date, OS, and test result should be added to the log after execution. A bug listed here is a designed reproducible test fixture, not a claim that every browser was physically tested in this environment.
