# Cedarline Kitchen & Home — Codex Development Rules

**Document:** Codex Development Rules  
**Project:** Cedarline Kitchen & Home  
**Website Type:** Premium Kitchen + Home Remodeling Demo Website  
**Stack:** Astro + Tailwind CSS + GitHub + Cloudflare Pages  

---

## 1. Project Goal

Build a fast, premium, conversion-focused demo website for **Cedarline Kitchen & Home**, a fictional family-owned design-build remodeling company serving the Triangle area of North Carolina.

The website must impress remodeler business owners first.

It should feel like a premium remodeling company website, not a basic contractor template.

---

## 2. Core Brand Rules

Follow the Cedarline Brand Guide.

### Brand Name

Cedarline Kitchen & Home

### Brand Direction

Warm Walnut Luxury

### Brand Feeling

- Premium
- Warm
- Family-owned
- Friendly
- Architectural
- Design-build
- Trustworthy
- High-end but approachable

### Avoid

- Generic contractor design
- Cheap handyman feeling
- Tech startup look
- Spa-like bathroom design
- Overly rounded UI
- Heavy shadows
- Excessive animations
- Bloated JavaScript

---

## 3. Approved Color Palette

Use only the approved Cedarline colors.

### Colors

```txt
#1F2328  Charcoal
#6B4E3D  Walnut Brown
#B08A4A  Muted Brass
#F7F3EE  Warm Ivory
#E8E2DA  Soft Stone
#6B7280  Secondary Text
#8B8B8B  Muted Text
#FFFFFF  White
```

### Usage Rules

- Use Warm Ivory as the main page background.
- Use Charcoal for headings and main text.
- Use Walnut Brown for primary CTAs and key accents.
- Use Muted Brass only for small premium details.
- Use Soft Stone for cards and section contrast.
- Do not introduce unrelated colors.
- Do not use gradients unless extremely subtle.
- Do not overuse dark sections.

---

## 4. Typography Rules

### Headings

Use **Sora**.

Weights:

- 600
- 700

### Body

Use **Manrope**.

Weights:

- 400
- 500

### Rules

- Headings should feel architectural and premium.
- Body copy should feel friendly and readable.
- Avoid decorative fonts.
- Avoid script fonts.
- Avoid fonts that make the site feel like Oakline Bath.

---

## 5. Design Rules

### Shape Language

Use sharp, refined UI.

Recommended:

- Cards: `rounded-lg`
- Buttons: `rounded-lg`
- Inputs: `rounded-lg`
- Image containers: `rounded-lg` or `rounded-xl`

Avoid:

- `rounded-full`
- pill buttons
- bubble cards
- overly soft UI

### Layout Style

Use:

- Editorial grids
- Large imagery
- Overlapping image moments
- Sharp sections
- Premium spacing
- Strong visual hierarchy

Avoid:

- Repeating 3-column icon grids everywhere
- Generic contractor template layouts
- Overcrowded sections
- Large walls of text

---

## 6. Required Website Pages

Build the site with these pages:

```txt
/
 /kitchen-remodeling
 /bathroom-remodeling
 /home-additions
 /cabinet-refacing
 /custom-cabinets
 /countertops
 /flooring
 /financing
 /service-areas
 /about
 /blog
 /contact
```

Optional later:

```txt
/blog/[slug]

---

## 7. Homepage Required Sections

The homepage must include these sections in this order unless the user changes the plan:

1. Concept project banner
2. Transparent header
3. Editorial hero
4. Cost calculator
5. Interactive transformation gallery
6. Services preview
7. Design-build process
8. Financing preview
9. Family-owned trust section
10. Service area preview
11. Blog preview
12. Final CTA
13. Footer

### Homepage CTA

Primary:

**Plan My Remodel**

Secondary:

**View Transformations**

---

## 8. Header Rules

### Default Header

- Transparent on homepage hero.
- Logo and navigation appear over hero.
- Must feel clean and premium.

### Scrolled Header

When scrolling:

- Add semi-transparent Warm Ivory background.
- Add subtle blur/glass effect.
- Add thin bottom border.
- Keep transition smooth.
- Avoid heavy shadows.

### Performance Rule

Use minimal JavaScript for scroll state.

Do not add large libraries just for header animation.

---

## 9. Hero Rules

The homepage hero must use the approved style:

**Editorial Hero**

It should include:

- Large typography
- Premium kitchen/home imagery
- Overlapping image composition
- Local Triangle positioning
- Family-owned trust cue
- Primary CTA
- Secondary CTA

Avoid:

- Basic full-width background hero only
- Same structure as Oakline Bath
- Too much dark overlay
- Too much text

---

## 10. Cost Calculator Rules

The calculator is a core feature.

### Placement

Homepage section #2, immediately after the hero.

### Requirements

- Free to use
- No email gate
- Shows rough range instantly
- Simple and fast
- Premium UI
- Mobile-friendly

### Suggested Inputs

- Project type
- Project size
- Finish level
- Cabinet option
- Countertop option
- Flooring option
- Layout changes
- Timeline

### Output

Show:

- Rough investment range
- Short explanation
- Suggested next step
- CTA: Plan My Remodel

### Avoid

- Complex math
- Too many steps
- Gated result
- Lead trap behavior
- Heavy JavaScript

---

## 11. Transformation Gallery Rules

Use the approved direction:

**Interactive Transformation Gallery**

### Do Not Use

- Pinterest gallery
- Masonry image dump
- Dedicated project pages
- Full case study pages
- Complex modal system unless very lightweight

### Card Requirements

Each card may include:

- Large visual
- Before/after toggle or slider
- Project type label
- City
- Short description
- Optional investment range
- Optional timeline

### Categories

- Kitchens
- Bathrooms
- Additions
- Cabinets
- Flooring

### Rules

- Keep it simple.
- Keep it fast.
- Make it premium.
- Prioritize visual trust.
- Do not overbuild.

---

## 12. Service Page Rules

Each service gets its own page.

### Services

- Kitchen Remodeling
- Bathroom Remodeling
- Home Additions
- Cabinet Refacing
- Custom Cabinets
- Countertops
- Flooring

### Each Service Page Should Include

1. Hero
2. Service overview
3. Visual proof / transformation section
4. Common project types
5. Simple process section
6. FAQ
7. CTA

### Rules

- Do not make all pages identical.
- Reuse components, but vary layout rhythm.
- Keep copy concise.
- Use strong imagery.
- Keep CTA consistent.

---

## 13. Financing Page Rules

The Financing page should feel educational and helpful.

### Include

- Hero
- Why financing helps
- Common financed projects
- Simple steps
- FAQ
- CTA

### Avoid

- Fake lender claims
- Guaranteed approval language
- Aggressive payment messaging
- Overpromising

---

## 14. About Page Rules

The About page should make Cedarline feel real, family-owned, and trustworthy.

### Include

- Family-owned story section
- Craftsmanship values
- Communication promise
- Respect-for-the-home promise
- Triangle local section
- CTA

### Avoid

- Corporate awards
- Long founder biography
- Generic mission statement
- Fake claims that sound too specific

---

## 15. Service Areas Page Rules

The Service Areas page should cover the Triangle area naturally.

### Include Cities

- Raleigh
- Cary
- Apex
- Wake Forest
- Holly Springs
- Durham
- Chapel Hill
- Morrisville
- Garner
- Fuquay-Varina

### Rules

- Use a premium city grid or map-inspired layout.
- Avoid keyword stuffing.
- Keep it helpful and visual.

---

## 16. Blog Rules

The blog should be simple.

### Blog Page

Create a blog index page.

### Blog Categories

- Kitchen Remodeling
- Remodeling Costs
- Design Ideas
- Financing
- Triangle Homeowners

### First Demo Blog Topics

- Kitchen Remodeling Costs in Raleigh and the Triangle
- Cabinet Refacing vs. Cabinet Replacement
- How to Plan a Kitchen Remodel Without Surprises

### Rules

- Do not build an overly complex CMS.
- Use simple local markdown/content structure if blog posts are added.
- Keep blog fast and static.

---

## 17. Contact Page Rules

The contact page should be titled around the main CTA:

**Plan My Remodel**

### Form Fields

- Name
- Email
- Phone
- City
- Project type
- Budget range
- Timeline
- Message
- Preferred contact method

### Form Rules

- Use clear labels.
- Make it easy on mobile.
- Avoid tiny inputs.
- Avoid clutter.
- Submit button should not say “Submit.”

Recommended button text:

**Send My Project Details**

---

## 18. Concept Project Banner

Because this is a demo website, include a visible concept label.

Recommended text:

**Concept project — sample website by AK Digital House LLC**

### Rules

- Must be visible.
- Must be tasteful.
- Do not hide it.
- Do not make the demo look like fake client work.

---

## 19. Astro Project Structure

Use a clean structure.

Recommended:

```txt
src/
  assets/
  components/
    common/
    layout/
    sections/
    ui/
  data/
  layouts/
  pages/
  styles/
public/
  images/
  favicon/
```

### Component Organization

Use components for repeated sections.

Recommended components:

```txt
ConceptBanner.astro
Header.astro
Footer.astro
Button.astro
SectionHeading.astro
HeroEditorial.astro
CostCalculator.astro
TransformationGallery.astro
ServiceCard.astro
ProcessSteps.astro
FinancingPreview.astro
ServiceAreaGrid.astro
FAQ.astro
CTASection.astro
ContactForm.astro
BlogCard.astro
SEOHead.astro
```

---

## 20. Astro Rules

### General

- Use Astro components for static sections.
- Use minimal client-side JavaScript.
- Do not add React unless absolutely necessary.
- Do not add unnecessary UI libraries.
- Keep pages static wherever possible.

### Build

The site must build successfully with:

```bash
npm run build
```

### Dev

The site should run with:

```bash
npm run dev
```

### Cloudflare Pages

Expected Cloudflare settings:

```txt
Framework preset: Astro
Build command: npm run build
Output directory: dist
```

---

## 21. Tailwind Rules

Use Tailwind utility classes.

### Rules

- Keep classes readable.
- Extract repeated patterns into components.
- Do not create messy one-off styling everywhere.
- Use consistent spacing.
- Use mobile-first responsive classes.
- Avoid arbitrary values unless needed.

### Mobile First

Design must work at:

```txt
375px minimum width
430px
Tablet
Desktop
Large desktop
```

---

## 22. SEO Rules

Every page needs SEO metadata.

### Required Per Page

- Unique title
- Meta description
- Canonical URL
- Open Graph title
- Open Graph description
- Open Graph image
- robots: index, follow
- One clear H1
- Logical H2/H3 structure

### SEO Component

Create or use `SEOHead.astro`.

### Canonical Base

Use final subdomain later.

Placeholder:

```txt
https://cedarline-demo.akdigitalhouse.com
```

Update before deployment if the subdomain changes.

---

## 23. Schema Rules

Add schema where relevant.

Recommended schema:

- LocalBusiness
- HomeAndConstructionBusiness
- Service
- FAQPage
- BlogPosting

### Rules

- Keep schema realistic.
- Do not invent fake license numbers.
- Do not invent fake reviews.
- Do not add fake awards.
- Do not make false claims.

---

## 24. Image Rules

Images must be optimized.

### Requirements

- Use WebP where possible.
- Use explicit width and height.
- Use useful alt text.
- Lazy load below-fold images.
- Avoid huge hero images.
- Avoid uncompressed stock photos.
- Use responsive images where possible.

### Image Mix

- 70% kitchens
- 20% whole-home/additions/living spaces
- 10% bathrooms

### Avoid

- Bathroom-heavy imagery
- Cheap stock contractor imagery
- Unrealistic AI-looking images
- Dark, low-quality photos

---

## 25. Performance Rules

Performance is mandatory.

### Target Lighthouse Scores

```txt
Performance: 95+
Accessibility: 95+
Best Practices: 95+
SEO: 100
```

### Requirements

- Minimal JavaScript
- No unnecessary libraries
- Static pages where possible
- Optimized images
- No heavy animation libraries
- No background videos
- No large unused CSS
- No excessive third-party scripts

### Allowed JavaScript

Only for:

- Mobile menu
- Header scroll state
- Cost calculator
- Before/after toggle or slider
- Form behavior if needed

---

## 26. Accessibility Rules

### Requirements

- Semantic HTML
- Proper heading order
- Accessible mobile menu
- Keyboard navigation
- Visible focus states
- Clear form labels
- Alt text for meaningful images
- Decorative images should have empty alt
- Good color contrast
- Buttons must have descriptive labels

---

## 27. Content Rules

The tone should be friendly, premium, and practical.

### Voice

- Clear
- Warm
- Helpful
- Direct
- Trustworthy

### Avoid

- Corporate jargon
- Pushy sales copy
- “Best in class”
- “Industry-leading”
- “Leverage”
- “Game-changing”
- “Results-driven”
- Overpromising

### Important

This is a concept company.

Do not invent:

- Real awards
- Real reviews
- Real license numbers
- Real client names
- Real case studies

---

## 28. Responsive Rules

Every page must be checked on mobile.

### Minimum

The design must work at 375px width.

### Rules

- No horizontal scrolling.
- Buttons must fit mobile.
- Text must be readable.
- Image layouts must stack cleanly.
- Header/mobile menu must work.
- Calculator must be usable on mobile.
- Contact form must be easy to complete.

---

## 29. Git Rules

Use small commits.

Recommended commit flow:

```txt
init astro project
add global layout and styles
add header footer concept banner
add homepage hero
add cost calculator
add transformation gallery
add service pages
add financing about service areas contact
add blog
add seo and schema
final responsive polish
```

Do not commit broken builds.

Run build before major commits when possible.

---

## 30. Codex Working Rules

When using Codex:

### Do

- Work in small tasks.
- Build one component or page at a time.
- Reuse existing components.
- Run the build after meaningful changes.
- Fix errors before moving to the next feature.
- Keep the design aligned with the Brand Guide.
- Ask before adding libraries.
- Ask before changing the sitemap.
- Ask before changing the color palette.
- Ask before changing the typography.

### Do Not

- Rebuild the whole site from scratch without permission.
- Add React unless needed.
- Add animation libraries without permission.
- Add a CMS without permission.
- Add project/case-study detail pages.
- Add fake testimonials.
- Add fake awards.
- Add fake license numbers.
- Use unrelated colors.
- Make the site look like Oakline Bath.

---

## 31. Recommended Build Order

Follow this order:

1. Initialize Astro + Tailwind project
2. Add brand fonts and global styles
3. Build layout
4. Build concept banner
5. Build header and footer
6. Build homepage hero
7. Build cost calculator
8. Build transformation gallery
9. Build service preview section
10. Build design-build process section
11. Build financing preview section
12. Build family-owned section
13. Build service areas preview
14. Build blog preview
15. Build final CTA
16. Build dedicated service pages
17. Build financing page
18. Build about page
19. Build service areas page
20. Build blog page
21. Build contact page
22. Add SEO metadata
23. Add schema
24. Optimize images
25. Responsive polish
26. Run Lighthouse/PageSpeed
27. Deploy to Cloudflare Pages

---

## 32. Done Criteria

The project is not done until:

- Brand feels like Warm Walnut Luxury
- Website does not look like Oakline Bath
- Homepage has calculator as section #2
- Header is transparent then glass/blur on scroll
- Transformation Gallery is simple and premium
- All required pages exist
- Dedicated service pages exist
- Financing page exists
- Blog page exists
- Contact form exists
- Concept banner is visible
- Mobile works at 375px
- Build passes
- Images are optimized
- SEO metadata exists
- Lighthouse target is realistic
- GitHub repo is clean
- Cloudflare deployment works

---

## 33. Final Reminder

This website should be premium, fast, and clear.

Do not overcomplicate it.

The purpose is to create a strong demo website that helps AK Digital House sell websites to remodeler business owners.

Build quality matters.

Speed matters.

Clarity matters.

Complexity does not.
