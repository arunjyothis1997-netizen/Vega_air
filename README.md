# VEGA Air

A design prototype of the VEGA Air app: plan a door-to-door journey from Mumbai to Dubai by the time you need to arrive. Built for the Design Innovation with AI course, M.Des, NIFT Mumbai.

Team: Ananya, Ankam Kaushik, Arundhathi, Nanditha, Nilanjan, Taysha.

## What's inside

| File | What it does |
|---|---|
| `index.html` | The app's screens |
| `styles.css` | Design tokens: colours, type scale, materials and motion |
| `app-logic.js` | Screen logic and the content dictionary (all interface copy) |
| `runtime.js` | Small script that draws the screens and handles taps |
| `boot.js` | Fits the app to the screen, times the splash, enables install |
| `manifest.webmanifest`, `sw.js` | Lets the app install to a phone's home screen and work offline |
| `./` | Photography, the splash aircraft and app icons |

No build step or installation is needed. It's plain HTML, CSS and JavaScript.

## Publish on GitHub Pages

1. Sign in to GitHub and create a new repository, for example `vega-air`. Make it public.
2. On the new repository's page, choose **uploading an existing file**.
3. Drag in every file from this folder (all of them sit side by side, there are no subfolders), then select **Commit changes**. `index.html` must be at the top level of the repository, not inside another folder.
4. Open **Settings › Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **main** and **/ (root)**, then **Save**.
5. After a minute or two the address appears at the top of that page, for example `https://your-username.github.io/vega-air/`.

## Using it

- On a computer it opens in a phone frame.
- On an iPhone, open the address in Safari, tap **Share › Add to Home Screen**, and VEGA opens full screen with its own icon.
- Add `?start=clock`, `?start=journey`, `?start=pass` or `?start=hours` to the address to open a specific screen. `?text=large` shows the larger text setting.

All names, times, prices and booking details are demo data.
