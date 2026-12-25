# CROSSCHECK test matrix

System under test: BrightPath Academy demonstration website (Home, Courses, Fees, Enquiry).

| Browser engine / browser | Desktop | Tablet | Mobile |
|---|---|---|---|
| Chromium (Chrome / Edge engine) | 1366 × 768 | 768 × 1024 | 390 × 844 |
| Firefox | 1366 × 768 | 768 × 1024 | 390 × 844 |
| WebKit (Safari engine) | 1366 × 768 | 768 × 1024 | 390 × 844 |

Playwright profiles are configured in `playwright.config.js`. Playwright WebKit is a useful Safari-engine approximation, not a substitute for testing actual Safari on macOS/iOS. Edge uses Chromium; separately verify actual Edge if required by the instructor.

## Pre-execution checklist (15+ test cases)

| ID | Test | Expected result |
|---|---|---|
| TC-01 | Open Home on each browser and viewport | No broken layout; title and main content visible |
| TC-02 | Open Courses page | Course cards fit viewport |
| TC-03 | Open Fees page at desktop | All columns readable |
| TC-04 | Open Fees page at mobile | Table scrolls inside its own container; no page-wide overflow |
| TC-05 | Open Enquiry page | Form fields align and remain usable |
| TC-06 | Submit empty enquiry form | Browser validation blocks submission |
| TC-07 | Enter malformed email | Email validation blocks submission |
| TC-08 | Enter invalid phone format | Pattern validation blocks submission |
| TC-09 | Submit valid enquiry | Demo success status appears |
| TC-10 | Navigate using header links | Each link opens the correct page |
| TC-11 | Navigate using keyboard Tab | Focus indicator is visible |
| TC-12 | Activate Skip to content | Focus/navigation reaches main content |
| TC-13 | Check hero illustration and icons | No missing visual assets |
| TC-14 | Check text at 200% zoom | Content remains readable without overlap |
| TC-15 | Open mobile menu | Menu opens and `aria-expanded` updates |
| TC-16 | Check form controls in WebKit | Input, select and checkbox styling remains consistent |
| TC-17 | Check horizontal scrolling | Only the fee-table region scrolls horizontally |
| TC-18 | Check page title and description | Each page has a meaningful title and description |
| TC-19 | Check reduced-motion preference | Smooth scrolling is disabled |
| TC-20 | Check footer links | Footer navigation works on every page |

## Execution record

The matrix and automated tests are supplied as a reproducible test plan. **Do not mark all 9 browser/viewport combinations as passed until you run them on your machine.** Use `npm test`; the generated Playwright report records actual pass/fail results. For actual Chrome, Firefox and Safari browser screenshots, capture the pages in those installed browsers and add them under `screenshots/`.
