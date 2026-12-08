# Cynbit Smart Planner API

Express 5, MongoDB (Mongoose 8), JWT in an httpOnly cookie. Needs Node 20 or newer.

## 1. MongoDB (choose one)

**Local (Windows):** run `winget install MongoDB.Server`, or use the MSI installer from mongodb.com
and tick "Install as a Service". Check it with `Get-Service MongoDB`.
URI: `mongodb://127.0.0.1:27017/cynbit_smart_planner`

**Atlas:** create a free cluster, add a database user (Database Access), allow your IP
(Network Access), then Connect > Drivers and copy the string. Add the database name before `?`:
`mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/cynbit_smart_planner?retryWrites=true&w=majority`
URL-encode special characters in the password (`@` becomes `%40`).

## 2. Run locally (VS Code PowerShell, from the project root)

Terminal 1, backend:

```powershell
cd server
npm install                      # install backend packages
Copy-Item .env.example .env      # create your private config
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"   # make a JWT secret
code .env                        # set JWT_SECRET, MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD (10+ chars)
npm run seed:admin               # create the admin account
npm run dev                      # API on http://localhost:5000, restarts on file changes
```

Terminal 2, frontend:

```powershell
npm install
Copy-Item .env.example .env      # sets VITE_API_BASE_URL=http://localhost:5000/api
npm run dev                      # http://localhost:5173
```

Planner: `/planner`. Admin: `/admin/login`. Use `localhost` (not `127.0.0.1`) so CORS and cookies match.
If PowerShell blocks `npm`, use `npm.cmd`. To change the admin password:
edit `.env`, then `npm run seed:admin -- --reset`.

## 3. API

All responses are `{ success, message?, data?, errors? }`. Admin routes need the login cookie.

| Method | Path (under /api) | Auth |
|---|---|---|
| GET | /health | no |
| POST | /inquiries/smart-planner | no (10 per hour per IP) |
| GET | /inquiries?page&limit&search&status | admin |
| GET, DELETE | /inquiries/:id | admin |
| PATCH | /inquiries/:id/status | admin |
| POST | /auth/login | no (10 failures per 15 min) |
| GET / POST | /auth/me, /auth/logout | admin |
| GET | /dashboard/stats, /dashboard/recent-inquiries | admin |

Logout invalidates all of that admin's sessions.
If you change the planner's service options, update `SERVICE_TYPES` in `models/Inquiry.js`.

## 4. Testing

```powershell
npm test     # needs MongoDB running; uses and DROPS the "cynbit_test" database
```

Postman: import `postman/cynbit.postman_collection.json`, set the `adminEmail` and `adminPassword`
collection variables, and run the whole collection in order.
To see saved records, open MongoDB Compass > `cynbit_smart_planner` > `inquiries`.

## 5. Deploy the backend to Render

1. Push to GitHub. Check `git status` first: no `.env` file should be listed.
2. Atlas > Network Access: allow Render's outbound IPs (shown in the service's Connect menu).
   `0.0.0.0/0` also works but is open to any IP, so use a strong database password.
3. Render > New > Web Service. Root Directory `server`, Build `npm install`, Start `npm start`.
4. Environment variables: `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=1d`,
   `CLIENT_URL=https://your-app.vercel.app` (no trailing slash; comma-separate several),
   `TRUST_PROXY=1`. Leave `PORT` to Render. Health check path: `/api/health`.
5. Create the admin from your PC: put the Atlas URI in your local `.env`, run `npm run seed:admin`.

## 6. Connect the Vercel frontend

1. In the root `vercel.json`, replace `YOUR-RENDER-SERVICE` with your Render service name.
2. In Vercel set `VITE_API_BASE_URL=/api`, then deploy the project root (framework: Vite).

Vercel forwards `/api` to Render, so the login cookie is first-party and `COOKIE_SAMESITE=lax` works.
Because requests arrive through a proxy, check that rate limits are per visitor: if different
users share one limit, try `TRUST_PROXY=2`.

Alternative without the proxy: set `VITE_API_BASE_URL=https://SERVICE.onrender.com/api` and
`COOKIE_SAMESITE=none` on Render. Browsers that block third-party cookies will fail to stay logged in.

Free Render services sleep when idle, so the first request after a pause can be slow.
