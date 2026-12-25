# Baseline defect fixture

This folder intentionally reproduces the three defects documented in `../reports/bug-report.md`. It is not the final runnable site. To reproduce BUG-001, copy `baseline/styles.css` over the root stylesheet temporarily, start the server and inspect Fees at 375px. For BUG-002 compare baseline and final control styles in WebKit. For BUG-003 inspect keyboard focus in baseline CSS. Restore the final root `styles.css` after testing.
