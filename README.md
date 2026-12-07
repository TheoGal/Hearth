# Hearth (fork)

This is a personal fork of [Hearth](https://github.com/rudra-avatar/Hearth), a custom home launcher for LG webOS TVs.

## Testing

All changes are tested on an LG C3 that is **not rooted**.

## Changes in this fork

Greek is now part of Hearth itself (from 2.3.0). This fork adds:

1. **Weather city names in Greek.** With Greek selected, the weather city search returns Greek names (for example Θεσσαλονίκη). After switching to Greek, search for your city again and pick it.
2. **Fonts with Greek letters only.** The font settings (Widget, Date, Weather and App names) offer only fonts that can show Greek: Inter, TV font, Commissioner, Manrope, Murecho, Comfortaa, Roboto Mono, Jura, Tektur and JetBrains Mono. Commissioner, Manrope, Murecho and Comfortaa are new; Roboto Mono, Jura, Tektur and JetBrains Mono gained their Greek letters. A previously chosen font that is no longer offered shows as Inter.
3. **LG Home style buttons.** Five buttons in the top left corner, as on LG Home: LG Account, Notifications, Quick Settings, Search and TV program (guide). Press Up from the app row to reach them, Up and Down to move between them, Down from the last one (or Right, or Back) to return to the apps. The pointer works too.
4. **Vignette.** The screen edges are gently darkened on every wallpaper, so the buttons and other light text stay readable.
5. **Custom tile icons.** Upload a PNG or JPG to [`public/custom-icons/`](public/custom-icons/) named after the app or input ID (for example `netflix.png`, or `com.webos.app.hdmi1.png` for HDMI 1) and it replaces that tile's icon in the next build. No root needed.

## Builds

Ready-to-install IPK files are on the [Releases](https://github.com/TheoGal/Hearth/releases) page, named after the Hearth version (for example `v2.3.0`). Install the IPK over your current Hearth; your settings stay.

## Updating from Hearth

For the fork owner: [`FORK-SYNC.md`](FORK-SYNC.md) is the checklist for syncing this fork with new Hearth versions.

## Original Hearth

For the original app, its documentation and its features, please see the [original Hearth repository](https://github.com/rudra-avatar/Hearth).
