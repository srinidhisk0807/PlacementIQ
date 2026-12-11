# Code0 Development Activity Log

**Important:** Complete this log while actually using the Code0 VS Code extension. The prompts below are suggested activities, not claims that Code0 has already executed them.

## Activity 1 — Understand application architecture
- Suggested prompt: "Trace how the React login request reaches the Express authentication route and explain the JWT flow. Do not change code."
- Code0 response / useful suggestion:
- Files inspected:
- Independent verification: Trace `client/src/services/api.js`, `server/src/routes/auth.routes.js` and `server/src/middleware/auth.js`.
- Final outcome:
- Screenshot: `docs/screenshots/code0-1.png`

## Activity 2 — React dashboard component#

- Suggested prompt: Review the student dashboard component for reusable components, loading states, responsive layout and accessibility. Suggest a small improvement.
- CodeZero response / changes:
  Suggested adding a spinner with role="status" and aria-live="polite" to improve loading feedback and accessibility.
- Files inspected:
  Student dashboard component in client/src/pages/.
- Independent verification:
  Checked the dashboard code for existing loading and error states.
- Final outcome:
  Identified an accessibility improvement for loading feedback. No application code modified.
## Activity 3 – Backend API and validation

- **Suggested prompt:** Review the PlacementIQ backend API routes, input validation, error handling, authentication and authorization. Identify possible improvements without modifying files.

- **CodeZero response / useful suggestions:**
  - Reviewed Express API route structure and responsibilities.
  - Identified missing Zod validation in admin routes.
  - Identified missing validation for student search query parameters.
  - Reviewed centralized error handling and JWT authentication.
  - Recommended adding Zod validation to admin routes for roles, companies and placement drives.

- **Files inspected:**
  - `server/src/app.js`
  - `server/src/server.js`
  - `server/src/routes/auth.routes.js`
  - `server/src/routes/student.routes.js`
  - `server/src/routes/admin.routes.js`
  - `server/src/middleware/auth.js`
  - `server/src/middleware/error.js`

- **Independent verification:** Reviewed the suggested file paths and checked the existing route and validation implementation.

- **Final outcome:** Identified backend validation and error-handling improvements. No application code was modified.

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
