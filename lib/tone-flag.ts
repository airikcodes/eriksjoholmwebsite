// The floating sun/moon (components/SunOrb.tsx, with its hide button) and the day/night tone are switched on or off
// with this one flag (Erik, 2026-12-04: day tone only, no sun toggle).
//
//   false (current): SunOrb is not mounted, and lib/theme-script.ts locks the site to the day (light) tone: it ignores
//                    ?theme=, the visitor's system dark mode and the clock, and clears any saved "theme-preview" value.
//   true:            the previous behaviour comes back (sun/moon orb + hide toggle, auto day/night by the visitor's clock).
//
// To bring the sun back: set SHOW_TONE_TOGGLE to true. Nothing else needs to change (all night-tone CSS is still in globals.css).
export const SHOW_TONE_TOGGLE = false;
