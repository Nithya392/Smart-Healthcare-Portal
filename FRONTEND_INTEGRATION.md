# SmartCare — patient frontend integration (Member 2)

Local integration for the Smart Healthcare Portal using the API contract reviewed from Member 3's backend (commit 66403ed). Apply these files on member-2-frontend only; do not merge or replace any backend files.

## Run
1. Keep the existing FastAPI process running at http://127.0.0.1:8002.
2. From the Smart-Healthcare-Portal repository in a separate PowerShell terminal:
   `python -m http.server 5500 --bind 127.0.0.1 --directory app`
3. Open http://127.0.0.1:5500/templates/index.html. Use fictional test accounts only. Do not open the pages via file://, because the backend permits HTTP origins on port 5500.
4. Login with the existing fictional patient's email and password, or register a new fictional user with a unique username and email.

## Connected APIs
- POST /register: registration; converts DOB to age, includes username and address.
- POST /api/auth/login: email/password login; patient-only portal, bearer token kept in per-tab sessionStorage for local demo, cleared on logout or invalid authorization. Do not deploy this prototype with real medical data without a production authentication/security review.
- GET /api/patients/me: dashboard name, read-only patient profile and booking identity.
- GET /api/doctors: live doctors, local filtering, booking link using doctor ID.
- GET /api/doctors/{id}/slots?date=YYYY-MM-DD: available schedule intervals; only Available, future slots, start time is submitted.
- POST /api/appointments: actual booking with authenticated patient ID and confirmation from the response.

## Known dependencies / limits
- Appointment history and profile update APIs are absent in the reviewed backend. History and dashboard counts are marked unavailable; profile is read-only. Medical records, prescription and password recovery actions are not connected.
- Doctor names, ratings, experience and fees were not returned by the reviewed API. The UI shows Doctor #ID when a name is absent and never fabricates fees or ratings.
- If the previous Swagger booking consumed your only test schedule, ask Member 3 for another future available schedule. An empty slot list is expected when none are free.
- The account-status comparison in Member 3's reviewed login implementation requires lowercase "active"; coordinate with Members 3 and 4 if a seeded doctor account uses "Active".
- Backend must validate requested schedules and prevent concurrent double bookings; frontend filtering alone is not sufficient.
- Development only: static HTML/JS and local HTTP, no deployment configuration or backend changes.

## Verification
Syntax checked using Node; HTML checked for unique IDs and actual appointment form containment. Mocked API/DOM harness passed registration, email login, JWT request headers, authenticated dashboard/profile, doctor filtering, available slot retrieval, booking payload and confirmation, booked-slot refresh, and unavailable history. A real browser run could not be completed in the packaging environment. Verify against the running local backend before committing.

## Commit after successful local smoke test
```powershell
git status
git diff --stat
git add app/static/js/patient.js app/templates/auth/login.html app/templates/auth/register.html app/templates/patient/dashboard.html app/templates/patient/doctors.html app/templates/patient/appointments.html app/templates/patient/profile.html app/templates/patient/appointment-history.html FRONTEND_INTEGRATION.md
git commit -m "Integrate patient frontend with FastAPI authentication and booking APIs"
git push origin member-2-frontend
```
