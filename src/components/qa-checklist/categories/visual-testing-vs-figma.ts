import type { CheckCategory } from "../types";

export const visualTestingVsFigma: CheckCategory = {
  category: "Visual Testing vs Figma",
  icon: "🎨",
  color: "#7C3AED",
  lightColor: "#F5F3FF",
  badge: "Frontend",
  items: [
    {
      id: "fig-1",
      title: "Page layouts match Figma frames at desktop (1440px)",
      description:
        "Hero, sections, cards and footers visually match approved Figma designs at the 1440px breakpoint.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
**Manual overlay method:**
1. Open Figma > right-click frame > Export > PNG @1x
2. Open the live page in Chrome at exactly 1440px wide
3. Install Chrome extension PixelParallel or PerfectPixel
4. Upload the Figma PNG and overlay it on the live page
5. Toggle overlay on/off to spot differences

**PixelParallel:**
https://chrome.google.com/webstore/detail/pixelparallel-by-htmlburger

**Automated visual regression with Playwright:**
\`\`\`bash
npm install -D @playwright/test
\`\`\`
\`\`\`js
// tests/visual.spec.ts
import { test, expect } from '@playwright/test';

test('homepage matches snapshot', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('https://staging.contentstack.com');
  await expect(page).toHaveScreenshot('homepage.png', { threshold: 0.02 });
});
\`\`\`
\`\`\`bash
# First run — creates baseline screenshots
npx playwright test --update-snapshots
# Subsequent runs — diffs against baseline
npx playwright test
\`\`\`

**Tip:** Prioritise high-traffic pages: homepage, pricing, blog listing, docs landing.`,
    },
    {
      id: "fig-2",
      title: "Typography matches Figma — family, size, weight, line-height",
      description:
        "All headings, body copy and labels use exact font specs from the Figma design system.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. In Figma: click any text > right panel shows font family, size, weight, line-height, letter-spacing
2. On live page: right-click text > Inspect > Computed tab in DevTools
3. Compare values directly

**DevTools console — inspect text on hover:**
\`\`\`js
document.addEventListener('mouseover', e => {
  const s = getComputedStyle(e.target);
  if (e.target.innerText) console.table({
    fontFamily: s.fontFamily,
    fontSize: s.fontSize,
    fontWeight: s.fontWeight,
    lineHeight: s.lineHeight,
    letterSpacing: s.letterSpacing,
  });
});
\`\`\`

**Check fonts are loading at all:**
DevTools > Network > filter by "Font" — woff2 files should return 200.

**Common mismatches:**
- Fallback system font showing (font failed to load)
- Line-height 24px in code vs unitless 1.5 in Figma
- Font weight 400 where Figma specifies 500`,
    },
    {
      id: "fig-3",
      title: "Colours match Figma design tokens exactly",
      description:
        "Brand colours, backgrounds, borders, and text colours are pixel-exact to Figma colour styles.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. In Figma: select element > right panel shows hex/rgba fill
2. In DevTools: inspect same element > Styles tab > check color/background-color
3. Compare hex values exactly

**DevTools eyedropper:**
- Open DevTools > click any colour swatch in Styles panel
- Use the eyedropper to sample from the live page

**List all CSS custom properties:**
\`\`\`js
const vars = [];
for (let sheet of document.styleSheets) {
  try {
    for (let rule of sheet.cssRules) {
      const m = (rule.cssText || '').match(/--[\\w-]+:\\s*[^;]+/g);
      if (m) vars.push(...m);
    }
  } catch(e) {}
}
console.log([...new Set(vars)].join('\\n'));
\`\`\`

**Check contrast while you're here:**
\`\`\`bash
npx @axe-core/cli https://www.contentstack.com --tags wcag2aa
\`\`\``,
    },
    {
      id: "fig-4",
      title: "Spacing and padding follow the 8pt grid",
      description:
        "Component internal padding, section gaps, and grid gutters match the Figma 8pt spacing system.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. In Figma: select component > right panel shows padding/gap values
2. In DevTools: Computed tab > Box Model diagram shows margin/padding in px

**Console script — spacing audit for selected element:**
\`\`\`js
const el = $0; // $0 = currently selected element in DevTools
const cs = getComputedStyle(el);
console.table({
  paddingTop: cs.paddingTop,
  paddingRight: cs.paddingRight,
  paddingBottom: cs.paddingBottom,
  paddingLeft: cs.paddingLeft,
  marginTop: cs.marginTop,
  gap: cs.gap,
});
\`\`\`

**Ruler extension:**
Chrome extension "Dimensions" — measures distance between any two elements.
https://chrome.google.com/webstore/detail/dimensions/

**Common issues:** Section padding 80px in Figma but 64px in code; card gap 24px vs 32px.`,
    },
    {
      id: "fig-5",
      title: "Component states match Figma (hover, active, focus, disabled)",
      description:
        "Interactive components show correct visual states as defined in Figma component variants.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
**Force element states in DevTools:**
1. Select element in Elements panel
2. Click the :hov button (top-right of Styles panel)
3. Check :hover, :active, :focus, :focus-visible one by one
4. Compare with Figma variant for each state

**States to verify per component type:**
- Buttons: default → hover (bg shift) → active (scale) → focus ring → disabled (opacity + cursor)
- Links: default → hover (underline/colour) → visited
- Inputs: default → focus (border highlight) → error (red) → disabled
- Cards: default → hover (shadow/lift/border)

**Playwright state snapshot:**
\`\`\`js
await page.hover('.primary-button');
await expect(page.locator('.primary-button')).toHaveScreenshot('btn-hover.png');
\`\`\`

**Focus rings — must always be visible:**
\`\`\`css
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
\`\`\``,
    },
    {
      id: "fig-6",
      title: "Icons and SVGs render crisply at all sizes",
      description:
        "Icons match the Figma icon set, are sharp at all zoom levels, and have correct viewBox.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. Zoom browser to 200% — SVG icons should stay sharp, not pixelate
2. Confirm icons are SVG not raster: DevTools > Elements — look for <svg> not <img src="*.png">
3. Check icon sizes match Figma spec (16, 20, 24px are standard)

**Good SVG pattern:**
\`\`\`jsx
<svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
>
  <path d="..." stroke="currentColor" strokeWidth="1.5" />
</svg>
\`\`\`

**Bad — missing viewBox, won't scale:**
\`\`\`jsx
<svg width="24" height="24">
  <path d="..." />
</svg>
\`\`\`

**Check for raster icons leaking in from CMS:**
DevTools > Network > filter Img — any .png icon file should be replaced with SVG.`,
    },
    {
      id: "fig-7",
      title: "Animations and transitions match Figma prototype timings",
      description:
        "Page transitions, hover effects, and scroll animations match the motion design spec.",
      sites: ["contentstack.com"],
      how: `# How to check
1. In Figma: open prototype mode > play interaction
2. On live site: trigger the same interaction
3. Compare: duration, easing curve, what property is animated

**Inspect animations in DevTools:**
DevTools > More tools > Animations panel — records and shows all active animations with playback.

**Check CSS transition values:**
\`\`\`js
const el = document.querySelector('.hero-cta');
console.log(getComputedStyle(el).transition);
// Expected e.g.: transform 0.2s cubic-bezier(0.4,0,0.2,1)
\`\`\`

**Common motion tokens to verify:**
\`\`\`css
--duration-fast: 150ms;
--duration-base: 200ms;
--duration-slow: 300ms;
--ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
\`\`\`

**Reduced motion — required for accessibility:**
\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
\`\`\``,
    },
  ],
};
