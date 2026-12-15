# Developer portfolio

## Run in VS Code
1. Install Node.js (current LTS) and VS Code.
2. Unzip, then File > Open Folder > `portfolio`.
3. Terminal > New Terminal:

    npm install
    npm run dev

4. Open the address shown (usually http://localhost:5173).
Production build: `npm run build`, then `npm run preview`.

## Customise
- Name, email, WhatsApp, GitHub, LinkedIn: `src/data.js` (`profile`).
- Also replace `[Your Name]` in `index.html` (title and meta tags).
- Projects, services, skill levels: `src/data.js`.
- About text: `src/components/About.jsx`. Colours: `src/index.css`.

## Make the contact form deliver
Create a free form at formspree.io (check its current free limits) and paste
the endpoint into `profile.formEndpoint`. Send yourself a test message.

## Connect GitHub projects
1. Create an empty repository on GitHub for each project.
2. In that project's folder:

    git init
    git add .
    git commit -m "First version"
    git branch -M main
    git remote add origin https://github.com/USERNAME/REPO.git
    git push -u origin main

3. Paste the URL into that project's `repo` in `src/data.js`.
4. Update `status` only when it is true.

## Deploy free
First push this portfolio to GitHub using the commands above.

**Netlify:** Add new project > Import from GitHub > build command
`npm run build`, publish directory `dist` > Deploy.

**Cloudflare Pages:** connect the repository, preset Vite, same command and folder.

Vercel's free Hobby plan is for non-commercial use, so it is not suggested
for a site that sells your services. Every later `git push` redeploys.

## Before sharing
- [ ] No placeholders left (`[Your Name]`, `[Level]`, example email, zeros).
- [ ] At least one project has real code and a README with screenshots.
- [ ] Form tested, and site checked on your phone.
