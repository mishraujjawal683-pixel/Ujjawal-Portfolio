Portfolio link: https://ujjawal-portfolio-orcin.vercel.app/
# Portfolio (Next.js + Tailwind)

Use the theme selector in the header to switch between Ocean, Midnight, Emerald, and Sunset. Your selection is saved in this browser.

## Quick start (Windows)
1. Extract the zip, then open THIS folder in VS Code (the one that contains package.json and app/).
2. Double-click `start.bat` (or run: npm install, then npm run dev).
3. Open http://localhost:3000
4. If VS Code still shows red errors: Ctrl+Shift+P -> "TypeScript: Restart TS Server".

## Make it yours (3 steps)
1. Put these in `public/`:
   - `profile.jpeg`  -> your photo (square works best)
   - `Your_Resume.pdf` -> your CV
2. Open `lib/data.ts` and change everything there:
   - `profile`  : name, role, links, photo path, CV path
   - `texts`    : section intros and the code card
   - `about`, `skills`, `projects`, `experience`, `certifications`, `education`
3. Also change the page title in `app/layout.tsx`.
4. Project screenshots (optional): put images in `public/projects/` and set `image: "/projects/name.png"` in `lib/data.ts`.

## Run
    npm install
    npm run dev      # http://localhost:3000

## Deploy
Push to GitHub, import the repo on vercel.com, click Deploy.
