# Yuewei Gao — Personal Portfolio

A static, single-page personal website for **CSI205TC Networking and Distributed Computing** at Xi'an Jiaotong-Liverpool University. It is built with semantic HTML5, plain CSS, and vanilla JavaScript: no build step, no frameworks, and no external runtime dependencies.

## Contents

| File | Purpose |
| --- | --- |
| `index.html` | Single-page site: hero, about, projects, skills, and contact |
| `style.css` | Responsive layout, light/dark themes, and motion styles |
| `script.js` | Theme persistence, mobile navigation, smooth scrolling, scroll reveal, and footer year |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |
| `README.md` | Deployment notes |

## Preview locally

Open `index.html` directly in a browser. For an experience closest to GitHub Pages, serve the folder over HTTP from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Before publishing

Update the placeholder contact details in `index.html`:

- Email: `yuewei.gao@example.com`
- GitHub: `https://github.com/your-username` and the matching visible label

The email address is intentionally a placeholder (`example.com`) and the GitHub URL points to a placeholder profile.

## Deploy to GitHub Pages

The contents of this `site/` directory should be the root of the repository — do not push the parent `Question2` folder.

1. **Create the repository.** On GitHub, create a new public repository named `xuangao881-ux.github.io`, replacing `xuangao881-ux` with your GitHub username.
2. **Initialise and commit** from inside the `site/` directory:

   ```bash
   git init
   git add .
   git commit -m "Add personal portfolio for CSI205TC"
   git branch -M main
   ```

3. **Connect and push.** Replace `xuangao881-ux` in the URL:

   ```bash
   git remote add origin https://github.com/xuangao881-ux/xuangao881-ux.github.io.git
   git push -u origin main
   ```

4. **Enable Pages.** In the repository, open **Settings → Pages → Build and deployment**. Set **Source** to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then click **Save**.
5. **Wait for deployment.** GitHub Pages will publish after the first deployment completes. The expected site URL is:

   ```text
   https://xuangao881-ux.github.io/
   ```

## Notes

- HTTPS is enabled by default for `github.io` sites. Keep **Enforce HTTPS** selected in the Pages settings once the certificate is ready.
- To use a custom domain, add the domain in **Settings → Pages → Custom domain**, create the required DNS records with your domain provider, and configure the domain's DNS to point at GitHub Pages. GitHub will add a `CNAME` file to the repository; keep it committed.
- `.nojekyll` is intentional. It prevents Jekyll processing so that all static files are served exactly as committed.
- The site makes no external font, stylesheet, or script requests. Only the contact links leave the page.
