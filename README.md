# 18 Chapters Until 18 ✨

> Eighteen chapters. Little discoveries. One unforgettable milestone.

![HTML](https://img.shields.io/badge/HTML5-static-E34F26) ![CSS](https://img.shields.io/badge/CSS3-responsive-1572B6) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E) ![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222222)

A handcrafted interactive birthday countdown, designed as a collection of daily experiences rather than an ordinary greeting card. Each chapter combines storytelling, original themed artwork and small interactive discoveries.

## Experience

- Eighteen daily chapters, December 3–20, 2026.
- A birthday celebration on December 21, 2026 (IST).
- A four-screen template for chapters 9–18: introduction, themed experience, letter and keepsakes.
- Planned recurring features: interactive envelopes, hidden messages, discovery counters, full dark mode and user-controlled music.
- A shared Memory Box for ten daily keepsakes and diary entries from chapters 9–18.

The experience is best explored one chapter at a time. This README intentionally avoids spoilers.

## Technology

Vanilla HTML, CSS and JavaScript; GitHub Pages; browser localStorage. No build step is required for the intended static architecture.

## Repository layout

```text
index.html                 # Main countdown
music_7.mp3                # Countdown audio (if present)
essentials/
  config.js                # Shared memory configuration
  memory.js                # Memory Box API and renderer
  memory.css               # Memory Box styles
  shared.js                # Shared interaction bindings
  shared.css               # Shared styles
day1/ ... day18/           # Individual chapter folders
  index.html
  msc_N.mp3                # Chapter audio convention (N = chapter number)
README.md
CHANGELOG.md
ROADMAP.md
CONTRIBUTING.md
SECURITY.md
LICENSE
.gitignore
```

This is the intended unified layout; older chapters may still need migration. Audio assets are optional for local testing.

## Run locally

From the repository root, with Python 3 installed:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000/ in a browser. Stop the server with Ctrl+C. Use a local server rather than opening individual HTML files directly, so chapters share an origin.

## Deploy to GitHub Pages

1. Push the project to your repository's `main` branch.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, then `main` and `/ (root)`.
4. Save and open the deployment URL shown by GitHub.
5. Check chapter links, audio and Memory Box persistence on the deployed site.

Use relative paths such as `../essentials/memory.js` and `../index.html` so project-site URLs work correctly.

## Privacy and accessibility

Memory Box progress is stored in the current browser, not synchronized between devices. Public static hosting does not provide private access or secure date locks. Only publish content and media you have permission to share. Audio should start only on request; chapters should remain readable without audio or storage.

## Project maintenance

See [Roadmap](ROADMAP.md), [Changelog](CHANGELOG.md), [Development guidelines](CONTRIBUTING.md) and [Security](SECURITY.md).

## Rights

Original project code is reserved by its respective rights holder. Third-party media retains its own rights. See [LICENSE](LICENSE).

---

Made with care, curiosity and a little bit of magic. 🦋
