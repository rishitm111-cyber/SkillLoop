# SkillLoop Project Status

Last reviewed: 2026-11-06

This tracker separates code present from behavior confirmed at runtime. Source review does not count as runtime verification.

## Backend

| Feature | Status | Notes |
|---|---|---|
| Signup, login, logout, session middleware | Implemented in source; runtime unverified | Auth controllers and routes exist. |
| Password field in User JSON | Source safeguard added; runtime unverified | User model JSON serialization removes `password`; match queries return only `_id`, name, bio, user type, and skill IDs. |
| Profile fetch, update, delete | Implemented in source; runtime unverified | Protected user routes exist. |
| Skill catalogue create/list | Implemented in source; runtime unverified | Skill add and list controllers/routes exist. |
| Offered/wanted skills add/remove | Implemented in source; add POST reported as HTTP 200 | Remove endpoints exist; runtime unverified. Duplicate adds currently return HTTP 500. |
| Mutual matches endpoint | Implemented in source; runtime unverified | `GET /matches` returns `{ matches: [...] }` with match-card fields only; runtime unverified. |
| Send, accept, reject connection requests | Implemented in source; runtime unverified | Protected routes and controller methods exist. |
| Accepted connections list | Implemented in source; runtime unverified | `GET /connections` calls `getMyConnections`. |
| Pending requests route | Route wiring corrected; runtime unverified | `GET /connection/requests` now calls `getPendingRequests`. Controller now populates sender name, bio, and user type for request cards; runtime unverified. |
| Dashboard aggregate endpoint | Router mounted; runtime unverified | `dashboardRouter` is imported and mounted in `backend/app.js`; endpoint returns user, matches, pending requests, and connections. |

## Frontend

| Feature | Status | Notes |
|---|---|---|
| Signup/login/session restoration/logout | Implemented in source; runtime unverified | Present in `App.jsx`, `Login.jsx`, and `Signup.jsx`. |
| Profile view/edit | Implemented in source; runtime unverified | Present in Dashboard. |
| Skill list and catalogue creation | Implemented in source; runtime unverified | Dashboard fetches and renders skills and has an add form. |
| Offered/wanted skill assignment and lists | Implemented in source; add POST reported as HTTP 200 | Dashboard has handlers and renders selected skill names. |
| Duplicate offered/wanted button state | Implemented in source; browser behavior unverified | Labels and `disabled` conditions are present. |
| Matches list | Source implementation present; runtime unverified | Dashboard fetches `GET /matches`, renders candidate names, and shows an empty state. |
| Frontend visual polish | Not started | Current App styles are Vite starter CSS; planned work includes consistent layout, responsive behavior, form/button/card styling, and clear loading/error/empty states. |
| Send connection request from a match | Not implemented | Backend endpoint exists. |
| Pending request list with accept/reject actions | Not implemented | Backend endpoints exist. |
| Accepted connections list | Not implemented | Backend endpoint exists. |
| Remove offered/wanted skill controls | Not implemented | Backend endpoints exist. |

## Next steps

1. Add the connection request flow from a match.
2. Verify the matches list in the browser and improve match cards if needed.
3. Add pending requests and accept/reject actions.
4. Add the accepted connections list and remove controls for offered and wanted skills.
5. Polish the frontend layout, responsive behavior, forms, buttons, and loading/error/empty states.
6. Verify API responses omit password fields, then verify backend and frontend flows in the running app and update each status above.

## Verification record

- Source files reviewed on 2026-11-06.
- User reported seeing HTTP 200 for an offered/wanted skill POST.
- Source review confirmed password omission and limited match projections; runtime response verification is pending.
- No automated tests or broader runtime checks have been run as part of this review.


## Rough remaining-time estimate

Approximately 6–10 focused hours for the tracked remaining frontend features, visual polish, and runtime verification. This is a planning estimate; issues found during runtime checks can add time.
