# DG Weather notes (checkpoint)

Read this first each session.

## Status (16 Dec 2026)
- Live: GitHub Pages from repo `BudgetronShredder/DiscGolfWeather`, branch main. Last ship: audit fixes 1-2 (fresh weather on return, picked invite date stays) (16 Dec 2026).
- Test copy: build in `test.html`, never `index.html`, until SHIP IT. test.html = index.html except the "(TEST)" title and TEST flag.
- No version number in the app.

## Only in test (test.html)
- Nothing.

## Waiting (audit 16 Dec 2026)
- Audit leftovers not done: 3 test file for scoring/midnight logic, 4 delete dead dayPicked code, 5 drop 'test.html' from sw.js file list.
- Review item 3 not done: switching apps clears the picked chart hour (one extra tap).

## Shipped
- Audit fix 1 (shipped 16 Dec 2026): when the app comes back on screen (visibilitychange), it gets fresh weather if the last load is over 30 min old, else just redoes the day (sunset/midnight switch).
- Audit fix 2 (shipped 16 Dec 2026): an invite date you pick yourself stays after ↻ or a course switch (same userSet guard as the tee time). Known limit: the default tee time still follows the card's day, not the picked date. Review fixes: a picked date that has passed goes back to the card's day; the last-load time is noted only on success, so coming back after no signal tries again.
- "✓ Saved" pop-up moved from the top (covered the title on phone) to just above the Copy/Send bar (shipped 16 Dec 2026).
- Invite tee time now defaults to the start of the best 3 hours; falls back to next hour / 10 AM when there is no best block. A time you set yourself still wins (shipped 16 Dec 2026).
- Midnight fix (shipped 16 Dec 2026): after sunset the app auto-shows tomorrow; if left open past midnight, ↻ or a course switch jumped one more day (showed Thu on Wed). `autoTomorrow` now holds the date it switched; `evaluateForecast()` goes back to today when the date changes. Found by LOOK.
- Best 3 hours button (shipped 16 Dec 2026): line under the icon row, "⭐ Best 8a–11a • 8% rain • 12 mph gusts". Tap sets tee time. `renderBestWindow()`, old score from 9546ed9 plus double cold cost under 40°F (grilled 16 Dec 2026: always says "Best", 3 hours everywhere, no chart shading, invite gets the time only). Says "Not enough daylight left for 3 hours" late in the day.

## Waiting on you
- Pick from the IDEAS list (16 Dec 2026): best time as default tee time, past rain, gust warning for tee time, feels-like in invite.

## What the app does (all in index.html)
- One card per course: icon row (next 2 hours, temp, gusts, rain, sunrise, sunset), best 3 hours line (tap sets tee time), rain countdown, last tee time (sunset minus 3 hours), radar link.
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
