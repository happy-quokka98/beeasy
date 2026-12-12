---
name: BEEASY
description: Bright, confident language-learning site for Georgify and the PJC Bridge exam in Batumi.
colors:
  white: "#ffffff"
  mint-50: "#f3f8f5"
  mint-100: "#e6f0eb"
  line: "#dbe6e0"
  ink: "#0f2a23"
  muted: "#4b5f58"
  forest: "#0c3a2d"
  forest-700: "#0f4a3a"
  forest-600: "#17644f"
  forest-on: "#e9f3ee"
  forest-on-muted: "#b9d3c7"
  gold: "#d9a640"
  gold-300: "#ecc976"
  gold-100: "#fbf1d8"
  gold-ink: "#7a5710"
typography:
  display:
    fontFamily: "Onest, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  display-inner:
    fontFamily: "Onest, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Onest, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Onest, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Onest, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "clamp(1.08rem, 1.4vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Onest, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Onest, Noto Sans Georgian, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 650
    lineHeight: 1.2
  script:
    fontFamily: "Noto Sans Georgian, Onest, sans-serif"
    fontSize: "clamp(3rem, 8vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "0em"
rounded:
  sm: "12px"
  md: "20px"
  lg: "28px"
  field: "14px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 2.5rem)"
  section: "clamp(4.5rem, 9vw, 7.5rem)"
  grid-gap: "1.5rem"
  card: "2rem"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.forest-600}"
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "52px"
  button-gold-hover:
    backgroundColor: "{colors.gold-300}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "52px"
  button-outline-hover:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.white}"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "42px"
  tag:
    backgroundColor: "{colors.mint-100}"
    textColor: "{colors.forest-700}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.32rem 0.75rem"
  tag-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.forest}"
  tag-soon:
    backgroundColor: "{colors.gold-100}"
    textColor: "{colors.gold-ink}"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "2rem"
  door-learn:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.forest-on}"
    rounded: "{rounded.lg}"
    padding: "clamp(2rem, 4vw, 2.75rem)"
  door-exam:
    backgroundColor: "{colors.gold-100}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "clamp(2rem, 4vw, 2.75rem)"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.85rem 1rem"
    height: "52px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0 0.9rem"
    height: "36px"
  nav-link:
    textColor: "{colors.ink}"
    rounded: "10px"
    padding: "0.6rem 0.8rem"
  nav-link-current:
    backgroundColor: "{colors.mint-100}"
    textColor: "{colors.forest}"
---

# Design System: BEEASY

## Overview
**Creative North Star: "The Open Classroom"**

BEEASY plays the language-app category straight and does it well, at the level of Busuu and Preply: a white ground with mint-tinted surfaces, deep forest green carrying every headline and primary action, and honey gold used as a warm fill that marks what matters. The room is bright and spacious so a language "often called impossible" reads as approachable from the first viewport. Georgian script is shown large and live (the alphabet phone, the word of the day) because the script is the content, not an ornament.

The structure is two equal doors: Georgify and the PJC Bridge exam get matching cards side by side, one forest, one pale gold. Each page earns one full-bleed forest band and one rounded forest CTA card; everything else sits on white or mint. The build rejects the dark, ornamental "heritage" mood of the previous site, along with glass, emoji and eyebrow labels.

**Key Characteristics:**
- White and mint grounds; forest green for headlines, primary buttons and one full-bleed band per page.
- Honey gold as fill on light grounds; the lighter gold-300 is the only gold allowed as text, and only on forest.
- Large rounded cards (28px), pill buttons and pill tags throughout.
- Onest set heavy and tight for display; Noto Sans Georgian for every run of Georgian script.
- Real photos in soft rounded frames with a quiet ambient shadow.
- One motion moment per page: the hero phone entrance and the letter swap.

## Colors
A cool, clean green-and-white palette with one warm gold accent that behaves like a highlighter.

### Primary
- **Forest** (#0c3a2d): headlines (h1 to h4), primary buttons, the topbar, the full-bleed band, the learn door, the CTA band and the footer.
- **Forest 700** (#0f4a3a): cards placed inside a forest section; tag text on mint.
- **Forest 600** (#17644f): primary-button hover, text links, the highlighted word in the hero headline, focus borders on fields.

### Secondary
- **Honey Gold** (#d9a640): fills only on light grounds: the hero headline underline bar, gold buttons, gold tags, phone progress bar, focus outline, checklist dots on forest.
- **Gold 300** (#ecc976): gold-button hover, text selection, and gold text on forest (topbar links, word of the day, partner monograms, footer brand).
- **Gold 100** (#fbf1d8): the exam door, the halo disc behind the phone, "coming soon" tags, light-button hover.
- **Gold Ink** (#7a5710): the only gold-family text on light grounds (founder roles, the "EASY" in the wordmark, soon-tag text).

### Neutral
- **White** (#ffffff): the page ground and card surface.
- **Mint 50** (#f3f8f5): alternating sections, inner-page heroes, hover wash on nav and chips.
- **Mint 100** (#e6f0eb): tags, icon tiles, image placeholders, the current nav item.
- **Line** (#dbe6e0): 1px card, header and divider borders; 1.5px field borders.
- **Ink** (#0f2a23): body text. **Muted** (#4b5f58): leads, card copy, captions.
- **Forest On** (#e9f3ee) and **Forest On Muted** (#b9d3c7): body and secondary text on forest.

### Named Rules
**The Highlighter Rule.** On white and mint, gold is a fill under dark forest text, never a text color; gold-family text on light grounds uses Gold Ink (#7a5710). On forest, Gold 300 may be text.

**The One Band Rule.** Each page gets one full-bleed forest section (plus the forest footer and topbar); more forest moves into rounded cards, not more bands.

## Typography
**Display and Body Font:** Onest (fallback system-ui, Segoe UI, sans-serif), set heavy (800/700) with negative tracking for headings, regular at 17px/1.6 for body. Friendly geometric shapes keep the bold sizes from feeling corporate.
**Script Font:** Noto Sans Georgian, weight 600, tracking reset to 0, applied through `.ka` and `lang="ka"` on every Georgian string.

### Hierarchy
- **Display** (800, clamp(2.75rem, 6.2vw, 5.25rem), 1.02, -0.035em): the home hero headline only. Inner pages use **Display Inner** (clamp(2.5rem, 5vw, 4rem)).
- **Headline** (700, clamp(2rem, 4vw, 3.1rem), 1.08, -0.03em): section h2s, balanced wrapping.
- **Title** (700, 1.3rem, 1.25, -0.015em): card and door headings; doors scale up to clamp(1.6rem, 2.6vw, 2.1rem).
- **Lead** (400, clamp(1.08rem, 1.4vw, 1.25rem), 1.55, muted, max 60ch): one supporting sentence under a heading.
- **Body** (400, 17px, 1.6): running copy; card copy in Muted.
- **Label** (650, 0.8rem, 1.2): tags. Buttons use 650 at 1rem; nav links 550 at 0.95rem.
- **Script** (600, clamp(3rem, 8vw, 5.5rem), 1.05): word of the day; the phone letter runs at 7.5rem.

### Named Rules
**The Heavy and Tight Rule.** Headings are always forest, 700 or 800, with negative tracking; nothing lighter than 700 is a heading.

## Layout
A centered 1200px container with fluid gutters (clamp(1.25rem, 4vw, 2.5rem)). Sections breathe with clamp(4.5rem, 9vw, 7.5rem) vertical padding and alternate white and mint. Section heads cap at 680px. Grids are 2, 3 or 4 columns with a 1.5rem gap; split layouts are 1fr 1fr (hero 1.1fr/0.9fr) with a clamp(2.5rem, 6vw, 5rem) gap. Breakpoints: 1080px (nav collapses to the burger), 1000px (3 and 4 columns fall to 2), 920px (hero stacks), 860px (splits, doors, CTA band stack), 640px (all grids to 1 column). The header is sticky at 76px; anchors clear it with a 96px scroll margin.

## Elevation & Depth
Mostly flat with tonal layering (white on mint, forest on white). Shadows are soft, forest-tinted and ambient, used for photos, the phone, dropdowns, featured pricing and card hover lift.

**Shadow Vocabulary:**
- `--shadow-sm` (0 1px 2px rgba(15,42,35,.06), 0 2px 8px rgba(15,42,35,.05)): reserved small lift.
- `--shadow` (0 2px 4px rgba(15,42,35,.05), 0 12px 32px -8px rgba(15,42,35,.14)): photo frames, card hover, featured plan, back-to-top button.
- `--shadow-lg` (0 4px 8px rgba(15,42,35,.06), 0 32px 64px -16px rgba(15,42,35,.24)): the phone mockup and dropdown menus.

**The Soft Lift Rule.** Resting cards carry a 1px Line border and no shadow; a shadow appears on hover (with a 4px rise) or for objects that physically float (photos, phone, menus).

## Shapes
Generously rounded everywhere. Cards, doors, photo frames, CTA band and the map use 28px; founder photos 20px; fields, store badges and form notes 14px; icon tiles 16px; logo and burger 12px; nav links and dropdown rows 10px. Buttons, tags, chips and the newsletter input are full pills (999px). Borders are 1px Line on cards, 1.5px on fields, 2px on outline buttons and the featured plan, and 2px dashed for "coming soon" placeholders.

## Components
**Buttons.** Confident pills, 52px tall (42px small), 0 1.5rem padding, weight 650, with an 18px trailing stroke icon. Variants: primary (forest, hover forest-600), gold (gold with forest text, hover gold-300), outline (2px forest border, fills forest on hover), light (white, hover gold-100) and ghost-light (translucent border, for forest grounds). All press to scale(.97); focus shows the global 3px gold outline at 3px offset.

**Store badges.** Near-black 52px pills with 14px corners, the store glyph and a two-line label; a white variant for forest grounds.

**Tags.** Small pills (0.8rem, 650) in mint/forest-700 by default, gold/forest for proof ("Certified venue", "Popular") and gold-100/gold-ink for "coming soon". They sit after the text they describe, never above a heading.

**Cards.** White, 1px Line border, 28px corners, 2rem padding, muted body copy; linked cards lift 4px with `--shadow` on hover. Media cards drop padding for a 16:10 image over a 1.6rem/1.75rem body. Icon tiles are 52px mint squares with 16px corners. Inside forest sections cards turn forest-700 with gold-tinted icon tiles.

**Doors (signature).** Two equal cards, side by side: Learn on forest with light text, Exam on gold-100 with ink text; 28px corners, min-height 360px, buttons pinned to the bottom.

**Alphabet phone (signature).** A near-black 300px phone (46px corners, `--shadow-lg`) on a gold-100 halo disc, showing a live Mkhedruli letter card, a gold progress bar and a full-width primary "Next letter" button.

**Alphabet banner (signature).** A full-bleed honey-gold (Gold) band under the home hero. All 33 Mkhedruli letters scroll past slowly in forest Noto Sans Georgian, each with its Latin sound, fading out at the edges and pausing on hover. A row of four facts sits underneath. It is gold, not forest, so the One Band Rule still holds.

**Motion.** There is one authored moment: the home hero entrance. The headline lines rise, the gold highlighter under "easy." draws in from the left, and then the copy, buttons and phone follow within about 0.4s. Elsewhere, only groups of cards marked `data-reveal` rise 18px and fade in once, staggered 70ms apart; whole sections never fade. Hover details: arrows nudge 3px and doors lift 4px. With reduced motion everything appears at once and the banner stands still.

**Inputs.** 52px fields, 14px corners, 1.5px Line border; hover darkens the border, focus turns it forest-600 with a 4px forest ring at 14% opacity. Labels are 0.9rem/600 forest above the field.

**Navigation.** Sticky white header (76px) that gains a Line border and soft shadow on scroll. Links are 10px-rounded with a mint-50 hover wash; the current page gets mint-100. Dropdowns are white 16px panels with `--shadow-lg`. Below 1080px a 46px burger opens a full-height menu with Line-divided rows.

**Chips.** 36px pills with a 1px Line border and forest text; hover adds mint-50 and a forest-600 border. Partner logos use the same form at 56px.

## Do's and Don'ts
### Do:
- **Do** set every heading in forest (#0c3a2d), weight 700 or 800, with negative tracking.
- **Do** use gold (#d9a640) as a fill under forest text on light grounds, and Gold Ink (#7a5710) when gold-family text is needed there.
- **Do** keep buttons, tags and chips as full pills (999px) and cards at 28px.
- **Do** give each page one full-bleed forest band and alternate white and mint sections.
- **Do** set Georgian in Noto Sans Georgian with `lang="ka"`, large and live where it carries the story.
- **Do** keep Georgify and PJC as equal doors with matching size and weight.
- **Do** honor reduced motion; the hero phone is the page's single motion moment.

### Don't:
- **Don't** put gold text on white or mint.
- **Don't** add eyebrow or kicker labels above headings, emoji, or glass and blur surfaces.
- **Don't** bring back the dark ornamental "heritage" look.
- **Don't** give resting cards a shadow; shadows are for hover and floating objects.
- **Don't** invent numbers, ratings or testimonials to fill a proof slot; use the honest "coming soon" placeholder.
