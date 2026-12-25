# Case Study No. 23 – CROSSCHECK – CROSS-BROWSER TEST REPORT FOR A COACHING INSTITUTE WEBSITE

**Subject:** Full Stack Development – I  
**Topic:** Browser Testing, DevTools Device Mode, Lighthouse, Validation, Bug Reporting

## Project overview

CROSSCHECK is an independent cross-browser and cross-device quality check for a multi-page coaching institute website. The sample site, BrightPath Academy, includes Home, Courses, Fees and Enquiry pages.

## Tech Info

- HTML5, CSS3 and vanilla JavaScript
- Browser testing: Chromium, Firefox and WebKit engines through Playwright
- DevTools device mode: responsive viewport, touch emulation and device presets
- Lighthouse: Performance, Accessibility, Best Practices and SEO
- W3C validation: validate each HTML page with the [W3C Nu HTML Checker](https://validator.w3.org/nu/)
- Bug-report template: ID, page, browser/device, reproduction steps, expected/actual result, severity and evidence

## Run in VS Code

**Prerequisites:** Node.js 18+ and npm.

1. Extract the ZIP.
2. Open the extracted `CROSSCHECK_Case_Study_23` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npx playwright install
   npm run start
   ```

5. Open `http://localhost:5173` in Chrome, Firefox or Edge.

To run the automated suite:

```bash
npm test
```

Playwright creates an HTML report in `playwright-report/`. Open it with:

```bash
npx playwright show-report
```

The configured matrix covers 3 browser engines × 3 viewport classes. WebKit approximates Safari's rendering engine; confirm in actual Safari on an Apple device if available.

## Screenshots and evidence

Add real screenshots after running the site and tests:

- At least two different browsers (for example Chrome and Firefox)
- DevTools device mode at mobile width
- Before and after screenshots for each of the three fixes
- Lighthouse homepage report before and after

Save screenshots in `screenshots/before/` and `screenshots/after/`. Do not submit placeholder or fabricated evidence. The screenshot checklist and file naming suggestions are in `screenshots/README.md`.

## Test matrix and checklist

See [`reports/test-matrix.md`](reports/test-matrix.md) for 3×3 matrix and 20 pre-execution test cases.

## Bug report and fixes

See [`reports/bug-report.md`](reports/bug-report.md). Three different bug types are documented with steps, expected and actual behaviour, severity and the corresponding fixes. The `baseline/` directory contains deliberately flawed source files for reproducing those defects. The project root contains the corrected implementation.

## Lighthouse comparison

See [`reports/lighthouse-comparison.md`](reports/lighthouse-comparison.md). Run both versions using identical settings and enter your actual Performance, Accessibility, Best Practices and SEO scores. Scores are deliberately left blank until measured on your computer.

## Analytical questions

### Q1. Why do browsers sometimes render the same CSS differently, and how do reset or normalise stylesheets help?

Browsers have their own rendering engines and historically used different default styles for elements such as headings, buttons, form controls, margins and input fields. Differences in supported CSS features, font availability, operating-system controls, sub-pixel rounding and browser versions can also affect the final appearance. A CSS reset removes many browser defaults so the developer starts from a predictable baseline. Normalize.css takes a gentler approach: it preserves useful defaults while making them more consistent across browsers. This project uses a small reset (`box-sizing`, margin and form-font rules) plus explicit component styles. Neither approach guarantees identical rendering; testing is still necessary.

### Q2. What are the limitations of DevTools device mode compared with testing on a real phone?

Device mode simulates viewport dimensions, device pixel ratio, touch input and sometimes network or CPU conditions. It does not fully reproduce a phone's hardware, physical screen, mobile browser UI, keyboard behaviour, safe areas, actual touch ergonomics, battery/performance constraints, installed fonts, OS-level form controls, sensor behaviour or real network conditions. Emulation is useful for quick responsive checks, but final acceptance should include real iOS Safari and Android Chrome devices where possible.

### Q3. How would you decide the severity of a bug? Give one example for each severity level.

Severity is based on impact, affected users, whether a core task is blocked, availability of a workaround and risk to data or business operations.

- **High:** A critical task is blocked or information is unusable for many users. Example: on mobile, the fee table is clipped so parents cannot read the total fee or payment plan.
- **Medium:** A feature works but has a significant usability or consistency problem. Example: the enquiry form controls render inconsistently in Safari, making fields harder to use.
- **Low:** A cosmetic or minor issue with little effect on completing a task. Example: a footer icon is slightly misaligned but all links and text remain readable.

## Outcome

The project contains a working four-page coaching institute website, a 3-browser-engine × 3-viewport test matrix, 20 test cases, Playwright automated checks, three documented baseline
defects and corresponding fixes, and a Lighthouse comparison template. Complete the real browser runs, capture screenshots and enter measured scores before final submission.

<img width="1361" height="646" alt="image" src="https://github.com/user-attachments/assets/fe241d9a-bfbd-4502-98fc-1f6e14c6afd7" />
<img width="1365" height="767" alt="image" src="https://github.com/user-attachments/assets/00802c15-d537-4739-9be8-4e2d69f280f6" />
<img width="1365" height="767" alt="image" src="https://github.com/user-attachments/assets/36feb709-b96c-4b3d-9352-55849062f2a0" />


