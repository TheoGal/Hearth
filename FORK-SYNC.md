# Updating this fork from Hearth

Checklist for when Hearth releases a new version. Follow it in order.

## 1. Sync

1. Open https://github.com/TheoGal/Hearth
2. Click **Sync fork**.
3. If it shows **Update branch**: click it, then go to step 3 below (Check the build).
4. If it says there are **conflicts**: go to step 2 below.

> **Never click "Discard commits".** It deletes every change made in this fork.

## 2. Conflicts (only if Sync fork reported them)

1. In the Sync fork box, click **Open pull request**.
2. On the pull request page, click **Resolve conflicts**.
3. For each file in the list, use the rule below. Conflicts look like this:

   ```
   <<<<<<< main
   (this fork's version)
   =======
   (Hearth's new version)
   >>>>>>> upstream
   ```

4. When every file is done, click **Mark as resolved**, then **Commit merge**, then **Merge pull request**, then **Confirm merge**.

Rules per file:

| File | What to do |
|---|---|
| `README.md` | Keep this fork's version (the top part). Delete Hearth's part and the marker lines. |
| `src/lib/weather.ts` | Take Hearth's new version, then make sure `geocodeUrl` looks like fix A below. |
| `src/lib/weathernet.ts` | Take Hearth's new version, then re-apply fix B below. |
| `src/lib/prefs.ts` | Take Hearth's new version, then re-apply fix C below. |
| `src/lib/clockfont.ts` | Take Hearth's new version, then re-apply fix D below. |
| `src/app.tsx` | Take Hearth's new version, then re-apply fix E below. |
| `src/lib/tiles.ts` | Take Hearth's new version, then re-apply fix F below. |
| `src/screens/Home.tsx` | Take Hearth's new version, then ask Claude: "re-apply the fork hooks in `src/screens/Home.tsx` of TheoGal/Hearth" (too many small lines to do by hand). |
| `src/screens/RemoteButtons.tsx` | See fix G below. |
| Anything else | Take Hearth's version. |

"Take Hearth's version" means: delete the part between `<<<<<<< main` and `=======`, and the three marker lines.

### Fix A: `src/lib/weather.ts`

The `geocodeUrl` function must be:

```ts
export function geocodeUrl (query: string, language = 'en'): string {
	return 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(query.trim().slice(0, 60)) + '&count=8&language=' + language + '&format=json';
}
```

### Fix B: `src/lib/weathernet.ts`

1. Under the line `import ... from './weather';` add:

   ```ts
   import {placeLanguage} from '../fork/placelang';
   ```

2. In `searchCities`, change `geocodeUrl(query)` to `geocodeUrl(query, placeLanguage())`.

### Fix C: `src/lib/prefs.ts`

1. Under the line `import {CLOCK_FONT_IDS, LABEL_FONT_IDS, ...} from './clockfont';` add:

   ```ts
   import {fontChoice, fontsForLanguage} from '../fork/greekfonts';
   ```

2. Find `choice('labelFont', 'look',` and change it to `fontChoice('labelFont', 'look',`. On the next line, after `LABEL_FONT_IDS,` add `'default',`
3. Find `choice('clockFont', 'clock',` and change it to `fontChoice('clockFont', 'clock',`. On the next line, after `CLOCK_FONT_IDS,` add `'inter',`
4. In `sideFontChoice`, change the two lines that start with `const values` and `const shown` to:

   ```ts
   	const values = (): string[] => ['same'].concat(fontsForLanguage(CLOCK_FONT_IDS));
   	const shown = (c: UserConfig): string => (fontsForLanguage(CLOCK_FONT_IDS).indexOf(get(c)) !== -1 ? get(c) : 'same');
   ```

### Fix D: `src/lib/clockfont.ts`

1. At the very top of the file add:

   ```ts
   import {greekSafeFont} from '../fork/greekfonts';
   import {withForkFonts, FORK_FONT_WEIGHTS} from '../fork/fonts';
   ```

2. Find `export const BUILTIN_FONTS: readonly ClockFontInfo[] = [` and change the `[` at its end to `withForkFonts([`. At the end of that list, change `];` to `]);`
3. Find `export const FONT_WEIGHTS` and, at the end of its list (after the last font, before `};`), add a comma and then:

   ```ts
   	...FORK_FONT_WEIGHTS
   ```

4. Find `export function fontWeights (id: string): readonly number[] {` and add this as its first line inside:

   ```ts
   	id = greekSafeFont(id);
   ```

5. Find `export function fontFamily (id: ClockFont): string {` and add the same line as its first line inside.

### Fix E: `src/app.tsx`

1. Under the line `import {applyLanguage, ...} from './i18n/pack';` add:

   ```ts
   import {useCustomIconsRev} from './fork/customicons';
   ```

2. Find `const recentWake = config.orderByRecent ? wakes : 0;` and add this line right under it:

   ```ts
   	const forkIconsRev = useCustomIconsRev(shownApps.map((a) => a.id).concat(shownInputs.map((i) => i.appId)), wakes);
   ```

3. A few lines below, at the end of the list that ends with `recentWake, themeRev]`, change it to `recentWake, themeRev, forkIconsRev]`

### Fix F: `src/lib/tiles.ts`

1. Under the last `import` line add:

   ```ts
   import {customIcon} from '../fork/customicons';
   ```

2. In `appTile`, under the line `const themed = themeIcon(app.id);` add:

   ```ts
   	const custom = customIcon(app.id);
   	if (custom) return {key: app.id, label: (edit && edit.label) || app.title, imageUrl: custom, color: app.color};
   ```

3. In `inputTile`, under the line that starts with `const tile: TileModel =` add:

   ```ts
   	const custom = customIcon(input.appId);
   	if (custom) { tile.imageUrl = custom; tile.sourceIcon = undefined; }
   ```

### Fix G: `src/screens/RemoteButtons.tsx`

This fork deleted this file: Hearth 2.3.0 no longer uses it, and its leftover texts broke the build. If a sync brings it back and the build fails with errors in `RemoteButtons.tsx`, delete the file again. If Hearth uses it again in a later version, keep Hearth's version.

## 3. Check the build

1. Open the **Actions** tab. Wait for **Build IPK** to finish.
2. Green: the new version is on the **Releases** page, for example `v2.3.0`. Install it.
3. Red: open the failed run and send the error to Claude.

## 4. After installing the new version

1. **Greek texts:** Hearth now ships Greek itself and machine translates its new texts. To correct one, send the fix to Hearth (issue or pull request for `docs/languages/packs/el.json`), not to this fork.
2. **New fonts:** if the new Hearth added fonts to the font lists, ask Claude: "check if Hearth's new fonts have Greek letters and update `src/fork/greekfonts.ts`".
3. **Fixed by Hearth:** if Hearth adds Greek letters for Roboto Mono, Jura, Tektur or JetBrains Mono, or Greek weather city names, ask Claude to remove the fork's version.
4. **Weather city:** if the city name turned back to English, search for the city again and pick it.

## Files that belong to this fork only

These never conflict and need nothing:

- `src/fork/` (all files: weather language, fonts and their Greek letters in `src/fork/fonts/`, buttons, vignette, custom icons)
- `public/custom-icons/` (your custom tile icons)
- `.github/workflows/build.yml`
- `FORK-SYNC.md`
