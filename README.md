# Baliram Sah — GitHub Pages Portfolio

Static responsive portfolio + GitHub-backed CMS. No Cloudflare, server, database or paid hosting.

## Important GitHub Pages URL detail
Your GitHub username is `Baliram-Sah`. Therefore the account's GitHub Pages user-site repository must be named **`Baliram-Sah.github.io`** and its canonical site URL is **https://baliram-sah.github.io/**. GitHub does not let a different repository name publish at `baliram.github.io` unless that is the actual account username or a separately configured custom domain.

## Deploy
1. Create a **public** repository named `Baliram-Sah.github.io` under the `Baliram-Sah` account.
2. Upload all files and folders in this project to the repository root on branch `main`.
3. Open repository Settings → Pages and select **GitHub Actions** as the source.
4. GitHub Actions deploys the site to `https://baliram-sah.github.io/`.

## Admin CMS
Open `https://baliram-sah.github.io/admin/`. Create a GitHub fine-grained personal access token:
- Resource owner: `Baliram-Sah`
- Repository access: only `Baliram-Sah.github.io`
- Repository permission: Contents — Read and write
- Use a short expiration.

Paste the token into the admin dashboard. It is kept in this tab's sessionStorage, never committed to the repository, and used to update `content/site.json`. Each save creates a Git commit and triggers a Pages deployment.

Security note: this is a personal static CMS, not server-side authentication. Do not add untrusted scripts or third-party widgets; malicious JavaScript on the site could access browser-held tokens. Never use a broad classic token. Revoke a lost token from GitHub settings.

## Local preview
Run `python3 -m http.server 8000` from the project root and visit `http://localhost:8000`.
