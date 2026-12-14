# Ramesh C · Engineering portfolio

A seven-section React and TypeScript portfolio built with Vite and React Three Fiber. The page works independently of WebGL. Scrolling moves the camera through the system map, and visitors can open the same case studies from the map or the project cards.

## Local development

Use Node.js 24 and npm. Install dependencies with `npm ci`, then run `npm run dev`. Use the URL Vite prints in the terminal. Direct section links include `/#projects` and `/#contact`.

The desktop scene loads during idle time. The still gateway preview in `public/images/gateway.png` comes from the 3D scene. On touch devices the first touch or keypress schedules loading. Reduced motion honors the operating system setting and the header toggle. Rendering pauses while idle. Reduced motion snaps the camera to the current scroll position. A static background keeps the page usable if WebGL or the scene download fails.

## Editing content

- Edit `portfolio.ts` for personal details, social links, skills, work experience and project records. Keep private drafts and phone numbers out of the repository. Visibility settings do not remove content from Git history.
- Give each project a unique ID, short title, specialty and approved public details. The build selects only records with `showOnPortfolio: true` and filters diagrams by ID in `publicContent.ts`. The gallery and scene share the same list. Update the approved count in the tests when publishing a new project.
- Add matching nodes and directed links in `src/data/projectArchitectures.ts`. Links use zero-based indices into the nodes array.
- Set a project's `githubUrl` or `liveDemoUrl` when a public link is available. Add an approved PDF to `public/` and set `person.resume.href` to its root-relative path to enable the download.
- Run `npm run social` to regenerate the tracked share card after changing the name or role. Install Chromium first.
- The contact form opens a draft through the visitor's email app. The website does not store or send messages.

## Verification

Install Chromium with `npx playwright install chromium`. Set `CHROME_PATH` to an existing Chromium executable to use it instead. Run these commands from the repository root.

```sh
npm run lint
npm run build
npm test
npm run audit
npm run render-check
```

The build type-checks both the client and Vite configuration. Tests read the current production build and start a local preview on port 4178. The Lighthouse audit uses port 4181. Its mobile score measures the initial page before touch interaction. The render check uses port 4179 to count WebGL clears per second during idle, scrolling and reduced motion. Test interactive frame rates separately on real devices.

GitHub Actions runs lint, build, content checks and Chromium tests on pushes and pull requests. The example domain in CI is only a metadata fixture.

## Publishing

Build with an HTTPS origin in `SITE_URL` for the canonical URL, sitemap, robots directive and absolute social image URL. Use an origin without a subpath. Vercel can supply `VERCEL_PROJECT_PRODUCTION_URL` when no explicit origin is configured. With neither setting the build omits the canonical URL and sitemap.

Deploy only `dist/` at the domain root. Vercel configuration includes a production content check and immutable caching for hashed assets. Use `npm run preview` to review the build locally. Check the public metadata, contact address, project visibility and approved resume before release.
