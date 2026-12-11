# PlacementIQ — Placement Intelligence & Student Job Role Fitment Platform

A MERN-stack MVP for student placement readiness, explainable job-role fitment, company eligibility, skill-gap analysis and placement-drive shortlisting.

## Implemented in this starter version
- JWT authentication with student/admin roles and bcrypt password hashing.
- Student dashboard with readiness score, role fitment, company fitment and improvement suggestions.
- Admin dashboard with student counts, search/filter, student creation and placement-drive shortlisting.
- MongoDB/Mongoose models for users, students, job roles, companies and placement drives.
- Configurable role competency weights stored in MongoDB.
- Explainable weighted fitment calculation and hard eligibility checks.
- Input validation, centralized API errors, Helmet, CORS and rate limiting.
- Seed data and demo accounts.

## Not yet implemented (future phases)
Live third-party coding-platform APIs, full GitHub repository-quality analysis, resume parsing, PDF/Excel reporting, real predictive ML models, email/forgot-password delivery, bulk Excel import and complete historical audit snapshots. Demo student evidence is seeded data, not verified external platform data. Fitment is guidance, not a guarantee of selection.

## Technology
- Frontend: React, Vite, React Router, Axios, Recharts, plain CSS
- Backend: Node.js, Express.js, Mongoose, JWT, bcryptjs, Zod
- Database: MongoDB Community Server or MongoDB Atlas

## Architecture
```text
PlacementIQ/
  client/                 React + Vite frontend
    src/
      components/         Sidebar, StatCard, ProtectedRoute
      context/            Auth context
      pages/              Login, StudentDashboard, AdminDashboard
      services/           Axios API client
      styles/             Global styles
  server/
    src/
      config/             MongoDB connection
      middleware/         Authentication, authorization, errors
      models/              User, Student, JobRole, Company, PlacementDrive
      routes/              Auth, student, admin, fitment, drive APIs
      services/             Fitment engine
      seed/                 Demo data and accounts
      app.js
      server.js
```

## Requirements to download
1. Node.js LTS (includes npm): https://nodejs.org/
2. MongoDB Community Server: https://www.mongodb.com/try/download/community
   - Or create a free MongoDB Atlas cluster: https://www.mongodb.com/atlas
3. Visual Studio Code: https://code.visualstudio.com/
4. Code0 VS Code extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0
5. Git for Windows: https://git-scm.com/download/win

Recommended VS Code extensions: Code0, ES7+ React/Redux snippets, Prettier, MongoDB for VS Code.

## Setup (Windows)
Extract the ZIP. Open the `PlacementIQ` folder in VS Code.

### 1. Configure backend
Open a terminal:
```powershell
cd server
copy .env.example .env
npm install
```
Edit `server/.env` and set `MONGODB_URI`. For local MongoDB use:
`mongodb://127.0.0.1:27017/placementiq`

Set a long random `JWT_SECRET` before using outside a local demo.

### 2. Seed sample data
```powershell
npm run seed
```
This creates demo users, sample students, role competency weights and company eligibility rules. Seeding clears/recreates only the demo collections in this database; use a dedicated development database.

### 3. Start backend
```powershell
npm run dev
```
Backend: http://localhost:5000
Health check: http://localhost:5000/api/health

### 4. Start frontend (new terminal)
```powershell
cd client
npm install
npm run dev
```
Frontend: http://localhost:5173

## Demo login
- Admin: `admin@placementiq.demo` / `Admin@123`
- Student: `student@placementiq.demo` / `Student@123`

These are demo credentials. Change them and the JWT secret before deployment.

## Main API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Authenticated | Current account |
| GET | `/api/students/me` | Student | Own profile |
| PUT | `/api/students/me` | Student | Update own evidence/profile |
| GET | `/api/students` | Admin | Search/filter students |
| POST | `/api/students` | Admin | Create student profile |
| GET | `/api/fitment/me` | Student | Own role and company fitment |
| GET | `/api/fitment/students/:id` | Admin | Fitment for a selected student |
| GET | `/api/admin/overview` | Admin | Institutional summary |
| GET | `/api/job-roles` | Authenticated | Role matrix |
| POST | `/api/job-roles` | Admin | Create/update a role |
| GET | `/api/companies` | Authenticated | Company requirements |
| POST | `/api/companies` | Admin | Create/update a company |
| POST | `/api/drives` | Admin | Create placement drive |
| GET | `/api/drives/:id/shortlist` | Admin | Ranked eligible candidates |

### Example fitment response
```json
{
  "role": "Software Development Engineer",
  "score": 82.4,
  "readiness": "Strong Fit",
  "breakdown": [
    { "competency": "DSA", "score": 76, "weight": 0.25, "contribution": 19 }
  ],
  "strengths": ["Programming", "Projects"],
  "gaps": ["DSA"]
}
```

## Fitment methodology
Role fitment is a weighted average of student evidence scores. Each role stores its own competency weights; the backend normalizes weights to 100% before calculating. Missing competency evidence is treated as zero and is shown as a gap, rather than silently omitted.

Readiness bands:
- 90–100 Exceptional Fit
- 80–89 Strong Fit
- 70–79 Placement Ready
- 60–69 Moderate Fit
- 50–59 Emerging Fit
- Below 50 Significant Skill Gap

Company eligibility is evaluated separately from technical fitment. CGPA and active-backlog rules determine eligibility; technical fitment measures skill match. A student who fails a hard rule is not marked eligible even if their skill score is high.

## Testing
Backend:
```powershell
cd server
npm test
```
Tests cover the fitment calculation and readiness classification. Also manually verify login, student dashboard, admin filtering, role/company fitment and drive shortlisting after seeding.

## Screenshots / demo
Run the app and capture:
1. Login page
2. Student dashboard
3. Admin dashboard and filtered student list
4. Placement drive shortlist

Add screenshots under `docs/screenshots/` and update this section with their filenames before submission.

## Code0 AI development experience
Install Code0 from the VS Code Marketplace, open this repository in VS Code, and use it during development. Do not claim an AI task was performed unless you actually ran it and checked the result.

Suggested 5 activities to perform and document in `CODE0_ACTIVITY_LOG.md`:
1. Ask Code0 to explain the React-to-Express request flow; independently trace the Axios service and API route.
2. Ask Code0 to help build/refine a dashboard component; inspect props, responsive behavior and browser console.
3. Ask Code0 to create or review a student API validation rule; test valid and invalid payloads with the API.
4. Ask Code0 to debug a MongoDB/Mongoose query or connection issue; verify using server logs and MongoDB records.
5. Ask Code0 to review the fitment engine and suggest edge-case tests; run tests and manually verify weighted contributions.

For each activity record the prompt, Code0 suggestion, files changed, what you independently verified and outcome. Include genuine screenshots of the Code0 interaction in your final submission.

## Security and limitations
This is an educational MVP. Use HTTPS, strong secrets, production MongoDB access controls, secure deployment configuration, backups and privacy/legal review before real student data is used. The demo seed data is fictional. Do not enter real student personal data into a public demo.
## Application Screenshots

### Admin Dashboard
![Admin Dashboard](docs/screenshots/screenshots/Screenshot%202026-12-11%20214650.png)

### Student Dashboard
![Student Dashboard](docs/screenshots/screenshots/Screenshot%202026-12-11%20214730.png)