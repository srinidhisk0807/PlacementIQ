# Code0 Development Activity Log

**Important:** Complete this log while actually using the Code0 VS Code extension. The prompts below are suggested activities, not claims that Code0 has already executed them.

## Activity 1 — Understand application architecture
- Suggested prompt: "Trace how the React login request reaches the Express authentication route and explain the JWT flow. Do not change code."
- Code0 response / useful suggestion:
- Files inspected:
- Independent verification: Trace `client/src/services/api.js`, `server/src/routes/auth.routes.js` and `server/src/middleware/auth.js`.
- Final outcome:
- Screenshot: `docs/screenshots/code0-1.png`

## Activity 2 — React dashboard component
- Suggested prompt: "Review the student dashboard component for reusable components, loading states, responsive layout and accessibility. Suggest a small improvement."
- Code0 response / changes:
- Independent verification: Run frontend, inspect desktop/mobile widths, verify browser console and dashboard values.
- Final outcome:
- Screenshot: `docs/screenshots/code0-2.png`

## Activity 3 — API validation
- Suggested prompt: "Review the student profile update endpoint and suggest validation for CGPA, backlogs and competency scores."
- Code0 response / changes:
- Independent verification: Send valid and invalid requests; confirm invalid input returns HTTP 400 and no invalid MongoDB update.
- Final outcome:
- Screenshot: `docs/screenshots/code0-3.png`

## Activity 4 — MongoDB debugging
- Suggested prompt: "Help diagnose a MongoDB connection or Mongoose query issue. Explain the likely cause before proposing a fix."
- Code0 response / changes:
- Independent verification: Check backend logs, `/api/health`, and the persisted document in MongoDB.
- Final outcome:
- Screenshot: `docs/screenshots/code0-4.png`

## Activity 5 — Fitment engine testing
- Suggested prompt: "Review the weighted role fitment function and identify edge cases such as missing scores, weights not summing to 1, and score boundaries. Suggest tests."
- Code0 response / changes:
- Independent verification: Run `npm test` and manually calculate at least one score using the displayed breakdown.
- Final outcome:
- Screenshot: `docs/screenshots/code0-5.png`
