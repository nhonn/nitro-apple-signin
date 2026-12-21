/**
 * The site's logo, drawn once for every place it appears: the header and the
 * docs layout (Logo.astro) and the social cards (src/pages/og/_card.ts).
 * Replace the drawing here to rebrand them all. Keep it a single-colour
 * mark; each place fills it with its own text colour.
 */
export const logo = {
  /** The drawing's box; callers size it by height and keep the ratio. */
  width: 32,
  height: 32,
  paths: [
    // The "G" from public/favicon.svg, its 3px round-capped stroke outlined as
    // filled shapes that all wind the same way, so their overlaps stay filled.
    "M23.66 10.38A9.1 9.1 0 1 0 25.09 16.13L22.11 15.87A6.1 6.1 0 1 1 21.14 12.02Z",
    "M16.4 14.5V17.5H23.6V14.5Z",
    "M20.9 11.2A1.5 1.5 0 1 0 23.9 11.2A1.5 1.5 0 1 0 20.9 11.2Z",
    "M22.1 16A1.5 1.5 0 1 0 25.1 16A1.5 1.5 0 1 0 22.1 16Z",
    "M14.9 16A1.5 1.5 0 1 0 17.9 16A1.5 1.5 0 1 0 14.9 16Z",
    // The dot, moved clear of the glyph: here it shares the glyph's colour.
    "M25 6A2.5 2.5 0 1 0 30 6A2.5 2.5 0 1 0 25 6Z",
  ],
};
