# COURTA frontend

COURTA includes a public landing page, sports directory, facility directory and facility details, plus email registration, sign-in and a private profile. Sports, facilities and account data come from FastAPI. Court photographs from the Figma mockup are local assets. Venue photos are associated with matching names and are illustrative. The pickleball photo was resized from [Outdoor pickleball courts by Wikideas1 (CC0)](https://commons.wikimedia.org/wiki/File:Outdoor_pickleball_courts.jpg).

## Run locally

Start MySQL and use the backend's existing environment and Python dependencies. From the repository root, start FastAPI in one PowerShell terminal:

```powershell
cd backend
python -B -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

From the repository root in a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open the URL Vite prints, typically `http://localhost:5173`. Use Node.js 20.19+ or 22.12+. Run `npm run build` to build the frontend and `npm run preview` to serve the build locally.

The frontend uses Vite's `/api` proxy for public sports and facility requests and `/auth/login`, `/auth/register`, and `/auth/me`. If FastAPI runs at a different address, copy `.env.example` to `.env.local` inside `frontend`, update `API_PROXY_TARGET`, and restart Vite. A deployment needs an equivalent API proxy and a fallback to `index.html` for browser routes.

Home and `/sports` share a catalog loaded from `GET /sports/`. A direct link to `/sports/:sportId/courts` can load its heading from `GET /sports/{sport_id}` and lists facilities from `GET /facilities/?sport_id={sport_id}`. Facility links from this view carry `sport_id` through to the protected booking page. Booking loads active courts for that sport, or all active courts at the facility when no sport was selected.

## Test the flows

1. Open Home and browse a facility while signed out. Choose **Book now**, then **Create an account**.
2. Use a disposable username, email and phone number to register. Check an invalid field and mismatched passwords first. After a successful registration, the sign-in page shows a confirmation. Register again using one saved identifier at a time to check the duplicate messages.
3. Try the wrong password, then sign in with the correct one. The app returns to the booking route. Select a court, enter date, time, and duration preferences, and check the summary. Open **My profile** to verify the account details, then refresh the page and confirm the session is restored.
4. Sign out from the profile. Visiting `/profile` or `/reservations` while signed out should open sign-in. Visiting `/matches/123/join` while signed out should open registration. Signing in after either redirect returns to the requested destination.
5. To check reconnect behavior, stop FastAPI while leaving Vite running, then attempt sign-in or reload a signed-in profile. Restart FastAPI and retry. Check the forms at phone, tablet, and desktop widths.

Booking, reservations and match joining have authentication gates. Booking preferences are a local draft. The current API has no reservation or matchmaking endpoints. The project provides a production build command. It has no lint or test script.

## Authentication and token storage

`AuthProvider` holds the active token and `/auth/me` profile in memory. It also keeps a copy of the token in `sessionStorage` so the same tab can restore the session on reload. The shared API client sends the Bearer header on protected requests. Successful registration ends at sign-in. A protected HTTP 401 clears the session, and a temporary connection failure offers a retry. The client uses the JWT expiration time to update the UI. FastAPI verifies the token and authorizes requests.

`sessionStorage` usually ends with the tab and is scoped to the origin. Scripts on that origin can still read it, so an XSS vulnerability could expose the token. Logout removes the local token and profile. An issued token remains valid on the server until it expires. Passwords are submitted to FastAPI and kept out of application storage and logs.
