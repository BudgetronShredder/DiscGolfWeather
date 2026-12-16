# DG Weather notes (checkpoint)

Read this first each session.

## Status (15 Dec 2026)
- Live: GitHub Pages from repo `BudgetronShredder/DiscGolfWeather`, branch main. Last live commit 571d033 (course list tap fix).
- Test copy: build in `test.html`, never `index.html`, until SHIP IT. test.html = index.html except the "(TEST)" title and TEST flag.
- No version number in the app.

## Only in test (test.html)
- Nothing.

## Waiting on you
- Pick from the IDEAS list (15 Dec 2026): best-time line, past rain, feels-like in invite, gust warning for tee time.
- Install text in `manifest.webmanifest` still says "Best 3 hours to play", but the one-card redesign (e9b4d1a) removed that feature. Fix the text or bring the feature back.

## What the app does (all in index.html)
- One card per course: icon row (next 2 hours, temp, gusts, rain, sunrise, sunset), rain countdown, last tee time (sunset minus 3 hours), radar link.
- Course dropdown: 9 courses near Eugene/Springfield/Corvallis, pin favorites.
- One chart: rain % area, temp bars, gust strip. Tap an hour to set tee time.
- Text invite: date, time, cardmate names, Copy Invite / Send Text (sticky bar).
- Disc tip from the day's max gust and rain.
- Week list, light/dark theme, install bar (Android button, iPhone how-to).
- After sunset it shows tomorrow on its own.

## File map
- `index.html`: the whole app (HTML, CSS, JS). Live.
- `test.html`: sandbox copy. Never commit.
- `sw.js`: offline helper. Caches app files only (cache name `dgw-v2`; bump it when files change a lot). Weather is not cached here.
- `manifest.webmanifest`: install name, colors, icons.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `icons.webp`: icons.
- `icons.blend`, `icons.blend1`: Blender source for icons. Never commit.

## Key facts in the code
- Weather: Open-Meteo forecast API (free, no key). Fetched per course in `loadCourseWeather()`.
- Saved on the phone only (localStorage): settings `dg_weather_v9` (course, pins, theme, names), last forecast per course `dgw_forecast_v1` (used when no signal).
- Courses list: `COURSES` near the top of the script. Round length: `ROUND_MINS = 180`.
- Don't overwrite saved settings (courses, pins, names) while testing.

## Next steps
- Pick an idea, build it in test.html, LOOK at phone size, then SHIP IT.
