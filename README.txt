RC PLANE COMPETITION 2026 — CERTIFICATE GENERATOR

FILES
- index.html: website page
- style.css: website styling
- script.js: name search, certificate preview and PNG download
- students.json: approved student names
- assets/certificate-background.webp: original certificate artwork
- assets/LobsterTwo-Regular.otf: embedded name font

TEST LOCALLY
1. Extract the ZIP folder.
2. Open a terminal/command prompt inside the certificate-generator folder.
3. Run: python -m http.server 8000
4. Open: http://localhost:8000
   (Do not open index.html directly; the browser needs a local web server to fetch students.json.)

PUBLISH ON GITHUB PAGES
1. Create a public GitHub repository, e.g. rc-plane-certificates.
2. Upload the CONTENTS of this folder (index.html, style.css, script.js, students.json, README.txt and assets folder) to the repository root.
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for GitHub Pages to publish. The link will look like:
   https://YOUR-USERNAME.github.io/rc-plane-certificates/

IMPORTANT
- The repository and students.json are public when using public GitHub Pages. The participant names can be viewed by anyone who knows how to inspect the site files.
- This is a simple name-based certificate lookup, not identity verification. Anyone can select another participant's name.
- The font and certificate are included locally, so the page does not depend on Google Fonts or an external image host.
