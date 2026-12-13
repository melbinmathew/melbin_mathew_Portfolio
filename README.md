# Melbin Mathew — Executive Portfolio

A fully static personal portfolio built with **HTML5, CSS3 and vanilla JavaScript**. No framework, no build step, no backend, no API keys. Every font, image, script and the resume PDF ships inside this folder, and all paths are relative, so it runs on GitHub Pages as is.

## Structure

```
index.html                  Page markup and content
favicon.svg                 MM monogram logo / favicon
.nojekyll                   Tells GitHub Pages to serve files as-is
assets/css/style.css        All styles (colours set as CSS variables in :root)
assets/js/main.js           Interactions and animations
assets/js/lenis.min.js      Smooth scrolling (Lenis, MIT)
assets/js/motion.js         Animation library (Motion, MIT)
assets/fonts/               Self-hosted Schibsted Grotesk, Instrument Serif, JetBrains Mono (OFL)
assets/img/                 Portrait and section imagery
assets/docs/Melbin_Mathew_Resume.pdf   File served by every "Download Resume" button
```

## Editing content

- **LinkedIn URL:** search `index.html` for `linkedin.com/in/` (2 places).
- **Email:** search `index.html` for `melbinmathew@gmail.com` (3 places, including `data-email` on the Copy button).
- **Resume:** replace `assets/docs/Melbin_Mathew_Resume.pdf` with a new file of the same name.
- **Photo:** replace `assets/img/melbin.webp` with a square image.
- **Colours:** edit the variables at the top of `assets/css/style.css`.
- Tenure figures ("17+ years at Aon", career bars, tenure ring) update automatically from today's date.

## Preview locally

Open `index.html` in a browser, or run a tiny local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub, e.g. `melbin-portfolio` (or `<your-username>.github.io` for a root URL).
2. Upload the **contents** of this folder (`index.html` must be at the repository root):
   - On GitHub: **Add file → Upload files**, drag everything in (including the `assets` folder and `.nojekyll`), then **Commit changes**; or
   - With git:
     ```bash
     git init
     git add .
     git commit -m "Portfolio"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<repo>.git
     git push -u origin main
     ```
3. In the repository go to **Settings → Pages**.
4. Under **Build and deployment** choose **Source: Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a minute or two your site is live at `https://<your-username>.github.io/<repo>/`.

### Custom domain (optional)

In **Settings → Pages → Custom domain**, enter your domain, then add a `CNAME` DNS record pointing to `<your-username>.github.io`. Tick **Enforce HTTPS** once it becomes available.
