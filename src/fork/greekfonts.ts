// Fork addition: the font choices (Widget, Date, Weather and App names fonts) offer only fonts that have Greek letters,
// in every language. A saved font without them (e.g. Hearth's default Outfit) is drawn as Inter.

import {stepValue, type UserConfig} from '../lib/storage';
import type {Press, PrefTab} from '../lib/prefs';

/** Built-in fonts whose typeface has no Greek letters (checked against each typeface's full character set). */
const NO_GREEK: readonly string[] = [
	'poppins', 'oswald', 'serif', 'outfit', 'worksans', 'bricolage', 'bigshoulders', 'lora', 'poiret', 'pixelify',
	'nunito', 'montserrat', 'jost', 'raleway', 'playfair', 'bebas', 'bevan', 'alfaslab', 'greatvibes', 'pinyon', 'kaushan'
];

/** The font actually used: `fallback` for a font without Greek letters. */
export function greekSafeFont (id: string, fallback = 'inter'): string {
	return NO_GREEK.indexOf(id) !== -1 ? fallback : id;
}

/** The fonts offered: only those with Greek letters. */
export function fontsForLanguage (all: readonly string[]): readonly string[] {
	return all.filter((id) => NO_GREEK.indexOf(id) === -1);
}

/** A font choice row (like prefs.ts `choice`) that follows the rules above. */
export function fontChoice (id: string, tab: PrefTab, all: readonly string[], fallback: string,
	get: (c: UserConfig) => string, set: (c: UserConfig, v: string) => UserConfig, text: (v: string) => string) {
	return {
		id, tab, kind: 'choice' as const,
		text: (c: UserConfig) => text(greekSafeFont(get(c), fallback)),
		change: (c: UserConfig, press: Press) => set(c, stepValue(fontsForLanguage(all), greekSafeFont(get(c), fallback), press === 'left' ? -1 : 1, press === 'ok'))
	};
}
