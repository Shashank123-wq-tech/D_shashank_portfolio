# Shashank Dixit · AI engineering portfolio

A responsive, light portfolio with six permanent project URLs, an interactive mathematical point cloud, locally hosted fonts and résumé, and an optional read-only GitHub activity service. Both folders use Node.js 22 or newer with no external runtime dependencies.

## Run locally

From the extracted project folder, open two terminals. Run the following in the first terminal.

```sh
cd backend
npm ci
npm start
```

In the second terminal, start the frontend. Use the commands for your shell.

**Windows PowerShell**

```powershell
cd frontend
npm ci
$env:PORTFOLIO_API_URL = "http://127.0.0.1:8080"
npm run dev
```

**Bash or zsh**

```sh
cd frontend
npm ci
PORTFOLIO_API_URL=http://127.0.0.1:8080 npm run dev
```

Open [the portfolio](http://127.0.0.1:5173/) and check [API health](http://127.0.0.1:8080/health). The development server builds on startup. Restart it after editing the source. To run the site without the API, omit the environment variable and start only the frontend.

## Deploy

Push the contents of this folder to one Git repository. Keep both folders and render.yaml together at the repository root.

### 1. Render backend

Create a Node web service from the repository or import the included render.yaml as a Blueprint. For a manual service, use the following settings.

| Setting | Value |
| --- | --- |
| Root directory | `backend` |
| Build command | `npm ci` |
| Start command | `npm start` |
| Health check | `/health` |
| Node.js | 22 or newer |

Render supplies the port. Once deployed, open your service URL followed by `/health` and check for `{"status":"ok"}`. Copy the HTTPS origin, without `/health`.

### 2. Vercel frontend

Import the same repository as a Vercel project.

| Setting | Value |
| --- | --- |
| Root directory | `frontend` |
| Framework preset | Other |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | Set `PORTFOLIO_API_URL` to the Render HTTPS origin |

Deploy. If the environment variable changes, rebuild the frontend. Open `/projects/grid-sentinel/` directly and refresh it to check the route. Each project has its own generated HTML file. Keep the directory routes in vercel.json and avoid a catch-all rewrite.

## How the site works

- `frontend/src/build.js` writes the homepage, project pages, illustrations and a 404 page to `dist/`. It reads the profile, projects and social links from `frontend/src/projects.js`. Edit the timeline, skills and awards in the build template.
- `frontend/src/art.js` draws the six SVG covers. `frontend/public/knot.js` draws the trefoil on a canvas. Drag or use arrow keys to rotate, then double-click or press Enter to reset.
- `frontend/public/main.js` controls project filters, navigation, email copying and the optional activity line. `frontend/public/style.css` controls colors, spacing, typography and responsive layouts.
- Each page includes static GitHub and demo links. Where configured, the browser also calls `GET /api/activity/{slug}`. The Render service reads the latest public commit from GitHub and returns only a short commit ID, date and URL. The service accepts the six defined slugs, shares concurrent lookups and caches successful requests for 30 minutes. It backs off for two minutes on failure. No token, database or personal message collection is involved.
- The website stays usable if the backend sleeps or GitHub rate limits requests. The activity line stays hidden on failure. The demo links point to independent Vercel and Streamlit deployments, which may have their own sleep or login screens.
- For a new project, add the project record, illustration, filter group and backend slug mapping. The source links use pinned commits so readers can inspect the version that informed each write-up.

## Content to review before publishing

- The site uses the supplied current M.S. CGPA of 7.26. The attached original résumé still shows 7.23 and includes a phone number. Replace `frontend/public/Shashank-Dixit-Resume.pdf` with a revised PDF if you want those details changed before publishing.
- The learning periods are estimates based on the degree dates, coursework and project years. Confirm them before publishing.
- Papeer’s ten saved cases average 0.978 contextual precision. The 0.83 in the résumé matches the first case. LocaleLive’s three-category benchmark is a development experiment. Fraud Detection uses the README model comparison and distinguishes the separate model card. Project statistics come from the supplied documents and repositories. The website build does not run model training or inference.

## Checks

Run `npm test` separately in `frontend` and `backend`. The frontend tests build every page and check navigation, assets, contacts and source links. Backend tests use a simulated GitHub response, so the test suite works offline.

## Assets

The included Inter and Instrument Serif web fonts have their licenses in `frontend/public/fonts/`. Lucide icons and their license are in `frontend/src/icons/`. GitHub and LinkedIn marks identify their respective services.
