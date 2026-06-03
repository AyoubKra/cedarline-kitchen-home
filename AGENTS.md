# Cedarline Kitchen & Home — Codex Agent Rules

**Project:** Cedarline Kitchen & Home — Premium Remodeling Demo Website
**Stack:** Astro + Tailwind CSS v4 + GitHub + Cloudflare Pages
**Built by:** AK Digital House LLC

---

## 1. The Most Important Rules

1. **Change only what you are asked to change.** Nothing else.
2. **Do not change fonts, colors, spacing, or shapes unless explicitly asked.**
3. **Do not move code into components unless explicitly asked.**
4. **Do not create new pages unless explicitly asked.**
5. **Do not add libraries or packages unless explicitly approved.**
6. **When a screenshot is provided, match it closely. See Section 9.**
7. **After every task, run `npm run build` and confirm it passes.**
8. **All new sections must visually match the approved components.**

---

## 2. Typography — Locked

### Heading Font: Cormorant Garamond

```css
font-family: "Cormorant Garamond", ui-sans-serif, system-ui, sans-serif;
font-weight: 600;
```

Used for: ALL headings — H1, H2, H3, H4 display usage.
Exception: H4 used as sublabels (scope-grid, form field labels) uses Sora 800 uppercase.

### Body Font: Sora

```css
font-family: "Sora", ui-sans-serif, system-ui, sans-serif;
font-weight: 400 / 500 / 600 / 700;
```

Used for: body text, navigation, buttons, labels, eyebrow, form fields, cards, small accents.

### Google Fonts import — in global.css only

```css
@import url("https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Manrope:wght@400;500;600;700&display=swap");
```

### H3 has two roles — use the right one

| Class | Size | Use |
|---|---|---|
| `.h3-title` | `clamp(1.55rem, 2.2vw, 2.2rem)` | Large card heading (service cards, question headings) |
| `.h3-label` | `clamp(1rem, 1.6vw, 1.2rem)` | Small card label (trust cards, financing cards) |

Default global h3 = label size. Add `.h3-title` class when the h3 is a large card title.

### H1 size
```css
font-size: clamp(2.35rem, 4.9vw, 5.05rem);
line-height: 1.12;
```

### H2 size
```css
font-size: clamp(2rem, 3.5vw, 3rem);
line-height: 1.2;
```

### H4 sublabel style (scope/form labels only)
```css
font-family: var(--font-body);
font-size: 0.9rem;
font-weight: 800;
letter-spacing: 0.12em;
text-transform: uppercase;
```

### Typography Rules

- Do NOT use Cormorant Garamond. It was removed.
- Do NOT use any other font.
- Do NOT override typography with random Tailwind font classes.
- Do NOT change font weights unless asked.

---

## 3. Colors — Locked

| Name | Hex | Usage |
|---|---|---|
| Charcoal | `#1F2328` | Headings, main text, footer bg, dark section bg, nav |
| Walnut Brown | `#6B4E3D` | Primary buttons, selected states, key accents |
| Muted Brass | `#B08A4A` | Eyebrows, separators, icon boxes, small details |
| Warm Ivory | `#F7F3EE` | Main page background, light sections |
| Soft Stone | `#E8E2DA` | Card bg on light, image placeholders, section bg |
| Secondary Text | `#6B7280` | Supporting body text, card descriptions |
| Muted Text | `#8B8B8B` | Placeholder text, muted labels |
| White | `#FFFFFF` | Button text on dark, footer text |

### Dark section footer bg
```
#13110e  (used as hero/services deep charcoal, slightly warmer than #1F2328)
```

### Color Rules

- Do NOT add any color not in this list.
- Do NOT use blue, purple, green, red, or orange.
- Warm Ivory is always the main page background.
- Brass is a premium detail only — do not overuse.

---

## 4. Shapes — Locked

**Everything is sharp. Zero border-radius everywhere.**

The global `* { border-radius: 0 !important }` reset is intentional and must stay.

| Element | Radius |
|---|---|
| Buttons | 0 |
| Cards | 0 |
| Icon boxes | 0 |
| Image containers | 0 |
| Form inputs | 0 |
| Dropdowns | 0 |
| Panels | 0 |

Do NOT add border-radius to any element.
Do NOT soften corners.
Do NOT use pill-shaped buttons.

---

## 5. Button System — Locked

All buttons use `.button` base class + one modifier. All buttons are sharp (no radius).

```
.button base:
  min-height: 3.35rem
  padding: 0.95rem 1.65rem
  font-family: Sora
  font-size: 0.95rem
  font-weight: 700
  border: 1px solid transparent
  transition: 180ms ease
```

| Class | Context | Background | Border | Text | Hover |
|---|---|---|---|---|---|
| `.button-primary` | Any | Walnut `#6B4E3D` | Walnut | White | `#59402f` bg |
| `.button-secondary` | Dark bg (hero, services) | Transparent | Brass 70% | Ivory | Brass 12% bg |
| `.button-secondary.on-light` | Light bg (calculator, financing) | Transparent | Charcoal | Charcoal | Stone bg |
| `.button-light` | Dark sections | Ivory | Ivory | Charcoal | Stone bg |
| `.button-dark` | Light sections | Charcoal | Charcoal | White | Walnut bg |

### Button Rules

- Do NOT create one-off button styles.
- Always use the `.button` base class.
- On dark backgrounds: use `.button-secondary` (brass border, ivory text).
- On light backgrounds: use `.button-secondary.on-light` (charcoal border, charcoal text).
- Arrow `<span aria-hidden="true">-></span>` is consistent across the design.

---

## 6. Icon Boxes — Locked

All icon boxes are square, sharp, brass-colored.

| Class | Size | Border | Background | Icon size |
|---|---|---|---|---|
| `.icon-box-sm` | 3.75rem × 3.75rem | none | `rgb(176 138 74 / 0.12)` | 1.65rem |
| `.icon-box-md` | 4.25rem × 4.25rem | none | `rgb(176 138 74 / 0.12)` | 1.65rem |
| `.icon-box-lg` | 4.7rem × 4.7rem | `1px solid rgb(176 138 74 / 0.5)` | transparent | 3.2rem |

All SVG icons inside icon boxes follow:
```css
fill: none;
stroke: currentColor;
stroke-linecap: square;
stroke-linejoin: miter;
stroke-width: 1.45–1.8;
```



---

## 7. Section Header Pattern — Locked

Every section follows this exact structure:

```astro
<p class="eyebrow mb-4">Short label</p>
<h2>Section heading text.</h2>
<span class="cedar-separator mt-5" aria-hidden="true"></span>
<p class="section-intro">One or two sentence description.</p>
```

### Eyebrow
```css
color: var(--color-brass);
font-family: Sora;
font-size: 0.72rem;
font-weight: 500;
letter-spacing: 0.26em;
text-transform: uppercase;
```

### Cedar separator
Brass line (3.75rem) + rotated brass diamond (0.42rem).
Always `mt-5` after h2.

---

## 9. Screenshot Rule

When I provide a screenshot:

- Treat it as the visual source of truth.
- Match: layout, spacing, typography hierarchy, card structure, image placement, colors, button style, section rhythm, and overall feeling.
- Do NOT redesign from scratch unless I explicitly say "redesign" or "new concept."
- Do NOT remove elements shown in the screenshot.

---

## 10. Editing Rules

When I ask for an edit:

- Change **only** the section, element, or property I asked about.
- Do NOT rebuild adjacent sections.
- Do NOT change global styles.
- Do NOT change Header or Footer unless I ask.
- Do NOT change fonts, colors, or spacing unless I ask.
- Do NOT add animations or hover effects unless I ask.
- Do NOT refactor working code.
- Preserve all classes and structure not related to the edit.

---

## 11. File Structure — Locked

```
src/
  components/
    Header.astro          ← reusable
    Footer.astro          ← reusable
    Layout.astro          ← reusable
    SEOHead.astro         ← reusable
    ConceptBanner.astro   ← reusable
    Button.astro          ← optional
    ContactForm.astro     ← only if used on 2+ pages
  pages/
    index.astro           ← ALL homepage sections inline
    kitchen-remodeling.astro
    bathroom-remodeling.astro
    home-additions.astro
    cabinet-refacing.astro
    custom-cabinets.astro
    countertops.astro
    financing.astro
    service-areas.astro
    about.astro
    blog.astro
    contact.astro
  styles/
    global.css
public/
  images/
AGENTS.md
BrandGuide.md
astro.config.mjs
```

### Section comments inside pages

```astro
<!-- ─── Hero ────────────────────────────────── -->
<section>...</section>

<!-- ─── Cost Calculator ──────────────────────── -->
<section>...</section>
```

- Do NOT split homepage sections into separate component files.
- Do NOT create pages not in this list without asking.
- Do NOT create project detail pages or case study pages.

---

## 13. JavaScript Rules

Allowed only for:
- Mobile menu toggle
- Header scroll state (transparent → glass/blur)
- Cost calculator logic
- Before/after image slider
- Simple form behavior

Do NOT use:
- React or any framework
- GSAP, Framer Motion, or any animation library
- Heavy slider libraries

---

## 14. Performance Rules

- Astro static output
- Tailwind CSS v4
- WebP images required
- `width` and `height` on all `<img>` tags
- `loading="lazy"` on all below-fold images
- `fetchpriority="high"` on hero image only
- No unnecessary third-party scripts

Target Lighthouse: Performance 95+, Accessibility 95+, Best Practices 95+, SEO 100

---

## 15. Accessibility Rules

- One H1 per page
- Descriptive `alt` text on images (empty `alt=""` for decorative)
- `<label>` for every form field
- Keyboard-accessible navigation, dropdowns, and sliders
- Visible focus states (brass outline)
- `aria-hidden="true"` on decorative elements

---

## 16. Content Rules

This is a demo website. Do NOT invent:
- Always include the concept banner:
```
Concept project — sample website by AK Digital House LLC
```

---

## 17. Build Confirmation

After every meaningful task:

```bash
npm run build
```

End every task with:
```
Files changed: [list]
What changed: [description]
Build: passed / failed
```

---

## 18. What Codex Must Never Do

- Never change typography without being asked.
- Never change brand colors without being asked.
- Never add border-radius to any element.
- Never remove the global `* { border-radius: 0 !important }` reset.
- Never split homepage sections into separate component files.
- Never create pages not in the approved list.
- Never add libraries without approval.
- Never redesign when only a small edit was requested.
- Never ignore a provided screenshot.
- Never use Cormorant Garamond — it was removed from this project.