# Lernheft

Personal German revision app (A1 · A2 · B1): A2 concepts, Sentence builder, Netzwerk neu A2 chapters, quizzes, flashcards and exam practice.

Runs as a home-screen web app (PWA) on iPhone: open the link in Safari → Share → **Add to Home Screen**. Works offline. Progress is stored only on the device (localStorage) — use **Home → Backup / move progress** to export or import.

- Live: https://amiraslam9907-ux.github.io/lernheft/
- Plain HTML/CSS/JS, no build step. All paths are relative.

## Files
- `index.html` — the home-screen app page
- `artifact.html` — the same app as a claude.ai artifact page (no `<html>/<head>`, uses the claude.ai skeleton)
- `styles.css`, `app.js` — shared by both pages
- `data-*.js` — content (A1, A2, Netzwerk chapters, concepts, Sentence builder, B1)
- `sw.js` — offline cache + update banner; `manifest.webmanifest`, `icons/`

## Release a change
1. Edit the files.
2. Bump `VERSION` in **both** `sw.js` and `app.js` (otherwise the iPhone won't update).
3. `git add -A`, `git commit -m "..."`, `git push`.
4. GitHub Pages redeploys in about a minute; the app shows "New version available → Update".
