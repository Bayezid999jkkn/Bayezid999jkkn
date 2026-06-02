# ApexHub Pro

ApexHub Pro is a premium static prototype for the purple/diamond themed app-store + social super app. It includes auth screens, store, app details, messenger, feed, reels, profile, settings, admin panel, multilingual UI switching, RTL support for Arabic, search filtering, and WebAudio sound effects.

## How to run and view it

### Option 1: Open directly

1. Open the repository folder.
2. Double-click `index.html`.
3. The app will open in your browser.

This is the quickest way because the prototype is plain HTML, CSS, and JavaScript.

### Option 2: Run a local server

From the project folder, run:

```bash
npm run serve
```

Then open this URL in your browser:

```text
http://localhost:4173
```

If you are running inside a cloud workspace or Codespaces-like environment, forward/open port `4173`, then visit the forwarded URL.

## Useful pages to preview

Use the left sidebar on desktop or the bottom navigation on mobile. You can also open these URLs directly:

| Page | URL |
| --- | --- |
| Store home | `http://localhost:4173/#store` |
| Login | `http://localhost:4173/#login` |
| Register | `http://localhost:4173/#register` |
| Forgot password | `http://localhost:4173/#forgot-password` |
| App details | `http://localhost:4173/#app-details` |
| Messenger | `http://localhost:4173/#messenger` |
| Feed | `http://localhost:4173/#feed` |
| Reels | `http://localhost:4173/#reels` |
| Profile | `http://localhost:4173/#profile` |
| Settings | `http://localhost:4173/#settings` |
| Admin panel | `http://localhost:4173/#admin` |

## How to test

Run the smoke test with:

```bash
npm test
```

The test checks that all major pages exist, theme colors are present, Bengali/English/Hindi/Arabic language entries exist, sound effects are implemented, premium gaming content exists, and reels snap scrolling is enabled.

## Notes

- No build step is required.
- No backend is connected yet; all data is demo/sample data in `src/app.js`.
- The language selector in the top bar changes the hero UI text and switches Arabic into RTL layout.
- The sound button in the top bar toggles UI click sound effects.
