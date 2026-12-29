# Offbeat

Offbeat is a jazz ear training prototype with 12 exercises, a daily practice session, and a review schedule that separates first-listen accuracy from recall after a break.

Try the ten-round daily session with the focus set to **All**. Learn a phrase, recall it later in a new key, and choose a harmony for its final note. The [research and design guide](docs/design.html) explains the exercises and which ideas still need testing.

## Run locally

From the repository root, run `python3 -m http.server 3000 --directory docs` and open <http://localhost:3000/>. The app uses the Web Audio API. Start at a comfortable volume.

Progress and settings live in browser storage. Each browser and site origin keeps its own history. No account or microphone is required.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/docs**, and save. The site uses relative asset paths and needs no build step.

## Offline build

Run `python3 bundle.py` from the repository root. Open the generated `Offbeat.html` in a browser to practice offline. The script also writes a standalone research guide and an archive of the site files.
