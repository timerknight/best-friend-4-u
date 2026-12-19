# Best Friend 4 U — evidence-based parenting guide (ages 0–15)

An offline web app for parents with research-backed guidance for every age. It includes read-aloud, citations on every claim, and printable worksheets.

## Open it
Double-click `index.html`. It works in Chrome, Edge, Safari and Firefox with no install and no internet (the font loads online but falls back gracefully).
If your browser blocks local scripts, serve the folder instead, for example `npx serve .`, and open the printed address.

**On a phone (iPhone or Android):** it installs as an offline app with its own icon and no app store. See [INSTALL.md](INSTALL.md).

## What's inside
| Area | Contents |
|---|---|
| Age guides | 6 bands: 0–12 mo, 1–3, 3–5, 6–8, 9–11, 12–15. There are 51 topics in total, each with an evidence grade, explanation, Do / Avoid lists, a "Get help if" box, linked printables and a "Research behind this" list. Some topics also have a quick "Try this" idea. |
| Activities | 69 step-by-step exercises for brain and thinking, speech and language, body and movement, life skills, and feelings and friends, indoors and outdoors (10–13 per age group). Each has what you need, the steps, why it matters for the child, what the parent gets, how to make it easier or harder, an evidence grade, citations, a Done checkbox and a printable card. Filter by age, area and place. |
| Boys, girls, culture & race | A section in each guide summarizing research on average sex differences and on culture and race, with the caveat that individual variation is larger. A child profile set to boy or girl highlights the relevant column. |
| 10 core principles | Cross-age findings, such as authoritative style, positive attention, no harsh discipline, emotion coaching and autonomy. |
| Myths | 18 popular beliefs tested against evidence. |
| Books & programs | 28 parent books and 15 programs, graded by evidence. |
| References | 205 studies, meta-analyses, trials, guidelines and books, each with a one-line "what it found" and a Google Scholar link. |
| Printables | 23 worksheets, games and trackers, such as the number board game, feelings cards, star chart, PRIDE special-time log, WOOP goals, media agreement, Plan B problem-solving and sleep diary. |
| Ideas | A roadmap of features to add (also in `IDEAS.md`). |

## Read-aloud
- Press **Play** in the bottom bar to read the page aloud. **Pause** keeps your place; **Stop** resets.
- **Click any sentence**, then press Play, to start from there. Click a sentence while it is reading to jump there.
- **Select any text**, then press Play, to start from the first selected word.
- Previous and next sentence buttons, speed (0.75×–1.5×), voice choice, and "Follow" auto-scroll.
- It uses the device's built-in voices (Web Speech API). Installing more voices in Windows, macOS, iOS or Android settings adds options.

## Evidence grades
- **A**: several randomized trials or meta-analyses agree.
- **B**: at least one randomized trial, or consistent large long-term studies.
- **C**: plausible expert consensus with limited direct testing.
- **Myth**: tested and not supported.

## Files
```
index.html            app shell
css/app.css           styles, including print styles for worksheets
js/data-refs.js       all references: [id, authors, year, title, source, type, what it found]
js/data-core.js       principles, myths, books, programs, ideas
js/data-ages-a.js     guides 0–5
js/data-ages-b.js     guides 6–15
js/data-acts-a.js     activities 0–5, plus the area (domain) and place labels
js/data-acts-b.js     activities 6–15
js/printables.js      printable sheets
js/tts.js             read-aloud engine
js/app.js             routing, profiles, progress, citations, printing, install button
manifest.webmanifest  app name, icons and colors used when installed on a phone
sw.js                 service worker: offline cache, auto-update (bump VERSION when files change)
icons/                home-screen icons (192, 512, maskable 512, Apple 180)
INSTALL.md            how to put it online and install it on iPhone / Android
```
To edit content, change the data files. Cite a source in any text with `[refId]` or `[refA,refB]`, using ids from `data-refs.js`.

## Privacy
Child names, birth dates and progress are stored only in the browser's localStorage on this device.

## Disclaimer
This app summarizes published research for education. It is not medical or psychological advice. Verify citations against the original papers before any commercial release, and have the content reviewed by qualified professionals (pediatrician, child psychologist).
