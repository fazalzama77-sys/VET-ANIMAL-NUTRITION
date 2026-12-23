# Animal Nutrition Studio · Visual review report

[Open the 97-plate gallery](tools/nutrition-gallery.html) · [Check lesson coverage and evidence](NUTRITION-REVIEW-REGISTER.md) · [View phone screenshots](tools/review-screens/)

## For a student

Open any theory topic or practical and tap **Start 90-second review**. The review works silently and advances on its own. **Full screen** expands the current scene. **Exit full screen** returns to the same point. **Back to lesson** returns to reading. If you use reduced motion, start with **Next** or choose **Play**.

At 48 seconds the review changes a condition. Trying a different setting pauses the clock. **Play** returns to the guided example. **More** offers the change, finished diagram, replay and a 1080 × 1920 PNG of the standard final example. The final picture stays visible. The PNG does not export a custom slider setting.

## Coverage and limits

The syllabus contains 68 theory topics (25, 9, 17, 17) and 29 practicals (14, 3, 5, 7). All 97 have separate scripts, questions, changes, conclusions and matching routes. No ID was missing or duplicated. The four unit overviews still use the earlier tools. Existing theory activities, including the rotating bunker, remain below the review.

These are draft revision aids. Each selects a central question, linked observations and a decision. Broader lessons still require the original notes for the full classification, detailed pathways, exceptions, standards, complete examples, safety procedures and tables. The register lists the original headings and the scope of each summary. A separate source is linked for at least one point in every row. That does not establish independent verification of every phrase, drawing or example.

Four dedicated diagrams cover feed energy, the Pearson square, the calf and dry matter. Six reviews plot input and output values, and three additional scenes illustrate silage, detergent fibre and feed processing. Other reviews share illustrated sequences, comparative layouts or measured bars. Many changes are guided comparisons between two stated examples. They do not predict individual animal performance. The new artwork uses local SVG. There is no new 3D anatomy model.

## Questions for faculty review

- **u3-t08.** The standard description gives 10% of body weight within 24 hours, while its key points give that quantity in the first 1–2 hours. The original text also presents a fixed starter threshold as assuring successful weaning. The review avoids a dosage and asks about sustained intake and health. Check the herd protocol against [Penn State on newborn calves](https://extension.psu.edu/feeding-the-newborn-dairy-calf) and [weaning readiness](https://extension.psu.edu/consider-more-than-days-of-age-when-weaning-calves). The drawing is a schematic of two destinations. Intermediate structures and the omasal canal are omitted.
- **p1-t05.** The opening principle equates loss on drying with water. The lesson later acknowledges volatile losses in silage. The review makes the condition explicit. The 50 g illustration demonstrates arithmetic only. Use the approved sample-specific procedure. See [FAO Manual 14, pp. 83–85](https://www.fao.org/4/i2441e/i2441e00.pdf#page=95).
- **u1-t14.** The description mentions heat of fermentation alongside heat increment. The same lesson includes it within heat increment in the key points. The diagram subtracts heat increment once. Its 100 units are illustrative. Confirm historic unit definitions against the prescribed text. See [Cherian, Bioenergetics](https://med.libretexts.org/Bookshelves/Veterinary_Medicine/A_Guide_to_the_Principles_of_Animal_Nutrition_%28Cherian%29/01%3A_Chapters/1.17%3A_XVII._Bioenergetics).
- **u4-t03 and p4-t01.** Original tables refer to BIS 2007. The [BIS product manual for IS 1374:2024](https://www.bis.gov.in/wp-content/uploads/2024/05/Revised-PM-1374-2024.pdf) describes a later specification. Confirm which edition the examination uses. The review avoids publishing the original numbers as current limits.
- **All units.** Faculty should review the scope of each condensed explanation, anatomy, label placement, clinical interpretation, calculation assumptions and method-specific terminology. Do not use illustrative intakes, production values or experimental examples as farm instructions. The practical reviews do not replace supervision or the approved laboratory method.

## Checks performed

- Local Chrome opened every lesson route. An accelerated review clock exercised all stages through 90 seconds, pause, stepping, the change, recall, held final, replay, exit, focus return and lesson switching. A separate real-time calf playback finished at approximately 90 seconds and held. These tests did not measure learning or retention.
- A separate layout sweep mounted all reviews at widths of 320, 360, 390, 768, 844 and 1366 CSS pixels, including landscape. Light mode used normal text. Dark mode used 125% root text. There were no player-width overflows in 11,640 sampled states. Text in the vector diagrams scales with the drawing. Extra scrolling may be needed in short windows or at large font settings.
- Browser-native full screen and the fixed viewport fallback were checked at 320, 390, 844 and 1366 pixels. Checked time and model preservation, exit, keyboard, route change, touch emulation and reduced motion. The fallback fills the page area and browser controls may remain visible.
- SVG text bounds and overlap checks, contact sheets and representative intermediate screens were used. These checks do not establish the biological identity of a structure. Label endpoints and every intermediate frame have not had a separate faculty audit.
- Recalculated worked examples, all heat increment settings and Pearson targets including endpoints and impossible values. Representative [calf full screen](tools/review-screens/full-screen-landscape.png), [phosphorus interpolation](tools/review-screens/p1-t12.png) and [PNG export](tools/review-screens/dry-matter-1080.png).
- Tested service worker installation and upgrades from caches b93416ca696c and 5ffa46781f37 to e25c43424a63 under a hosted subpath. Offline reload, practical launch, export and sample user records passed. The highlight remained on occurrence 1 (the second occurrence). Network requests outside the test origin were deliberately blocked. Real account sync, physical phones, device installation and performance on low-end hardware remain untested.

## Files and preservation

The player and drawings are in `js/nutrition-review.js` and `js/nutrition-plates.js`. The scripts are in `data/nutrition-stories.js`, with scoped styling in `assets/css/nutrition-review.css`. Two lines of the lesson renderer in `js/app.js` extend the existing visual slot and retain the old fallback. The Deep View tip now avoids the launch button. The page and service worker load the new files, and the version generator produced the same fingerprint twice.

All 20 pre-existing data, revision HTML and revision PDF files matched their before-work hashes. Original notes, tables, question banks and explanations were preserved. No other application or APK was changed by this work. The browser regression scripts under `tools/` use a separate local installation of Playwright Core and Chrome. No runtime package is required.
