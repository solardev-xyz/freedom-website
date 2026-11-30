# Freedom website style

Read this before you change anything visual on the site. It covers how the
site looks, not how it is built. The tokens below are what `src/assets/site.css`
already ships (the "Grit" design). Reuse them; don't add new ones.

## The reference: the start page painting

The look comes from the painting on the browser's start page
(`freedom-browser/src/renderer/pages/images/home.png`). It is not a website,
and the site should feel like the painting, not like a SaaS landing page.

- **Space.** Large calm fields of one colour (a deep teal sky) with all the
  detail packed into one band. Most of the canvas is empty, and the busy part
  is low and to one side, not centred.
- **Type.** There is no type in it. So text on the site sits quietly on the
  colour fields: one family, white, set tight, and never decorated.
- **Contrast.** Two big opposites, teal and red-copper, meet at hard vertical
  edges. Fine dark lines and small square blocks add structure. Nothing is
  glossy: everything has grain, and there are no soft shadows.
- **Texture.** A printed, slightly worn surface. On the site this becomes the
  two-colour dither (`src/assets/dither.js`), never a smooth gradient.
- **Accent.** One small bird is the only figurative thing. The site gets one
  accent per view, the white download button, and nothing competes with it.

## Tokens

**Type.** Inter only (variable, self-hosted), with `ss01` and `cv11`.
Weights: 400 for body, 550 to 650 for labels, links and buttons, 700 for
headings, which use negative tracking: h1 `clamp(2.4rem, 6vw, 4.4rem)` at -0.035em, h2
`clamp(1.8rem, 4vw, 2.7rem)` at -0.03em. Body has a line height of 1.55;
prose is 1.06rem at 1.7 and at most 680px wide. Balance short lines with
`text-wrap: balance`.

**Colour.** Teal sections are `#173637` dithered into `#005a5d`. Copper
sections are `#9c4330` dithered into `#79271a`. Panels on them are solid:
`#12302f` on teal, `#6b2517` on copper. The footer is `#292a2a`, the
download block is `#1b1b1b` with `#3a3a3a` lines. Text is white. Links in
dark prose are `#9fe0da`; on the white article pages they are `#0b6b6d`.
Sections are separated by one dark umber line, `rgba(36, 22, 13, .75)`.

**Shape.** Buttons and pills are fully rounded (999px). Cards and tiles use
14px, images in posts 10px. No other radii.

**Space.** Content is at most 1080px wide with 24px side padding. Sections
have 120px of vertical padding (80px on phones). Leave the space empty; don't
fill it to make a section feel finished.

**Motion.** Hover changes colour or opacity over .15s. Nothing moves,
lifts or scales.

## Banned

- A second typeface, a serif or mono for flavour, or light weights (under 400).
- A new colour. If something needs to stand out, use white or the layout.
- Smooth gradients, glassy blur panels and drop shadows on cards or buttons.
- Hairline borders around everything. The umber section line and the
  download block's lines are the only rules.
- Hover lifts, bouncing, scroll animations.
- Grey "muted" text on the dark sections. Use white, lower the opacity if
  you must (no lower than .7).
- Icon-in-a-circle feature grids, stat counters, testimonial carousels,
  logo walls with boxes, emoji.
- A hero with two equal buttons. There is one primary action: download.

## Working on a page

1. Describe the layout in words first: which sections, teal or copper, what
   is in each, where the one primary action is.
2. Build it with the existing classes and tokens.
3. Take a screenshot at desktop and phone width.
4. List five things in the screenshot that a default template site also
   has (centred icon grid, generic card shadow, grey subtitle, extra
   button...). Fix each, then repeat until the list is empty.
