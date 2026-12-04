// Home page intro teaser (Erik, 2026-12-04). Flip these two constants to compare.
//  HOME_INTRO_VARIANT:   "a" = general "who I am"; "b" = more live / performance.
//  HOME_INTRO_PLACEMENT: "top" = above "Which path shall we take?"; "booking" = above the live-photo carousel; "below-carousel" = between the carousel and the booking heading; "in-carousel" = the sentences become text-card slides inside the live carousel (HomeIntro block not rendered).
// Texts live in dictionaries/*.json under "homeIntro" (non-English locales are unapproved translations).
export const HOME_INTRO_VARIANT: "a" | "b" = "a";
export const HOME_INTRO_PLACEMENT: "top" | "booking" | "below-carousel" | "in-carousel" = "in-carousel";
// HOME_CAROUSEL_LOOK: "story-bars" = Instagram-style segmented progress bars on top, half-tap prev/next, thin arrows on desktop, no dots pill; "classic" = round arrow buttons + dots pill.
export const HOME_CAROUSEL_LOOK: "story-bars" | "classic" | "projected" = "story-bars";
// HOME_CAROUSEL_TRANSITION: what sits between the carousel photo and the cream "What experience..." section. "water" = mirrored, rippled reflection of the current slide fading to cream; "fade" = plain soft gradient to cream; "none" = hard edge.
export const HOME_CAROUSEL_TRANSITION: "water" | "fade" | "none" = "fade";
// "projected" = story bars + the photos look projected on a plaster wall (grain, edges and bottom dissolve into the cream, projector dissolve on slide change). No reflection band under it.
// HOME_CAROUSEL_ANALOG: analog film feel on the carousel photos (static grain, lifted blacks, slightly desaturated, no colour cast, gentle vignette). No animation, no SVG filters. Default on.
export const HOME_CAROUSEL_ANALOG: boolean = true;
