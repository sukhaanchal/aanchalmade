# Handoff note

Aanchal's portfolio site: a plain HTML/CSS/JS rebuild of aanchalsukhramani.framer.website. There is no build step.

## Where it is
- All current work is on the `new-design` branch.
- `main` auto-publishes to sukhaanchal.github.io/aanchalmade and still has the OLD design.
- Preview: run `python3 -m http.server 8000` in this folder, then open http://localhost:8000

## Pages
- `index.html`: intro on the left, 6 project cards on the right
- `about.html`, and `writing/` (one article)
- One folder per project, in this order: `prompt-defender`, `purecipher`, `mareechi`, `compra-surveys`, `compra-memberships`, `phyfarm`
- `styles.css` (newer rules at the bottom override older ones), `story.js` (reel viewer and video list), `motion.js` (scroll motion)
- After editing `styles.css` or `story.js`, bump the `?v=` number in the HTML files.

## Decisions to keep
- Layout follows luno.framer.website, with Aanchal's own fonts (Fraunces, Inter, Geist Mono). Card captions are Helvetica Neue 14px.
- Home cards: one per row, sharp corners, no underline on hover.
- Nav is only Writing and About. No top bar on project pages, just a round back button.
- Project pages: text fixed on the left, 5-6 images maximum on the right.
- Motion is very subtle: no fade-out, no blank screen between pages.
- No "coming soon" states and no "open to freelance projects" line.
- Project URLs are `/project-name/`.
- Skills is hidden on About, not deleted. The git tag `version-with-skills-experience` has the old home page.
- Playground comes after launch.

## Still to do
1. Real text and images for every project except PhyFarm. Replace the `[Placeholder]` text and grey boxes.
2. A real reel for each project. All 6 use `assets/design-story.mp4` for now; change `video` in `story.js`.
3. Aanchal to check drafted copy: the About intro and second paragraph, the card tags for Prompt Defender, PureCipher and Mareechi, and Prompt Defender's reel line.
4. Connect aanchalmade.com to GitHub Pages. Do NOT touch the MX record (email). Confirm hello@aanchalmade.com receives mail.

## Working rules
- Ask Aanchal before pushing to `main` (it goes live) or changing DNS.
- Explain things simply, without developer jargon. Check desktop, iPad and phone.
