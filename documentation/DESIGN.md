---

version: 1
name: Hull
description: An editorial Fumadocs site for Hull's planned GPUI release workflow.

colors: { ink: "#1B2430", accent: "#B9472B", paper: "#FFFFFF", surface: "#F4F6F7", line: "#E1E6E8", body: "#343C44", muted: "#626E78", forest: "#173E31", on-dark: "#FFFFFF" }
typography: { display: { fontFamily: "Roobert, Arial, sans-serif", fontSize: 64px, fontWeight: 500, lineHeight: 1.05 }, body: { fontFamily: "Roobert, Arial, sans-serif", fontSize: 16px, fontWeight: 400, lineHeight: 1.6 } }
spacing: { base: 4px, content: 24px, section: 96px }
---

## Direction

The `getdesign add airtable` reference informs the page's open spacing, clear type hierarchy, and restrained use of strong surfaces. Hull keeps its own name, mark, colors, and copy. Do not reuse Airtable's logo, font files, product imagery, or copy.

The docs should read like a project site, not a feature-complete product page. Keep the scaffold status visible. Label future workflow diagrams and capabilities as planned. Do not invent product screens, customers, metrics, or launch dates.

## Color

Use a white canvas, dark ink, quiet cool-neutral dividers, and coral for small emphasis. Use forest green for the planned workflow panel. Keep most of the site neutral so the logo and release steps carry the color.

Dark mode uses charcoal surfaces with the same coral and forest identity. Maintain readable text and control contrast in both modes.

## Type

Roobert is the intended typeface for the site and wordmark. The site must use a properly licensed webfont file before Roobert is served publicly. Until that file is available, use a system sans-serif fallback. Do not bundle trial files.

Use moderate weights and let size, spacing, and contrast establish hierarchy. Keep paragraphs comfortable to read and headings in sentence case.

## Layout and components

- Keep the Fumadocs navigation and article structure. Customize through Fumadocs theme variables and existing layout slots.
- Use generous but consistent spacing, fine dividers, and a small number of flat surfaces.
- Keep cards informational and link destinations clear. Avoid invented product UI.
- Keep the logo mark legible at favicon size; use the wordmark in the navigation and on the home page.
- Preserve keyboard focus, reduced-motion behavior, and responsive layout.
