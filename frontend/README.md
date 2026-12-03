# COURTA frontend

This prototype includes the signed-out landing page, a facility directory, and individual facility details. Facility records come from FastAPI. Court photographs from the Figma mockup are local assets. Venue photos are associated with matching names and are illustrative.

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

The frontend calls `GET /facilities/` and `GET /facilities/{facility_id}` through Vite's `/api` proxy. If FastAPI runs at a different address, copy `.env.example` to `.env.local` inside `frontend`, update `API_PROXY_TARGET`, and restart Vite. A deployment needs an equivalent API proxy and a fallback to `index.html` for browser routes.

## Demo flow

Open Home, select Explore courts, choose a facility, and use the breadcrumb to return. The directory can filter by city and sort by facility name. With existing records in MySQL, the detail page shows the selected facility's city, hours, description, and coordinates when present.
