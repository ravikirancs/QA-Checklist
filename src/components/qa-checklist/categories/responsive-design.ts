import type { CheckCategory } from "../types";

export const responsiveDesign: CheckCategory = {
  category: "Responsive Design",
  icon: "📐",
  color: "#0891B2",
  lightColor: "#ECFEFF",
  badge: "Frontend",
  items: [
    {
      id: "resp-1",
      title: "Layout correct at all 5 key breakpoints",
      description:
        "Pages render without overflow, clipping, or broken layouts at 320px, 375px, 768px, 1024px, and 1440px.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
**DevTools Device Mode:**
1. DevTools > device icon (Ctrl+Shift+M)
2. Set mode to "Responsive"
3. Drag the width handle and pause at these sizes:
   - 320px — smallest iPhone SE
   - 375px — iPhone 14
   - 768px — iPad portrait
   - 1024px — iPad landscape / small laptop
   - 1440px — standard desktop

**What to check at each width:**
- No horizontal scroll bar
- Text is readable (body min 16px)
- Navigation collapses to hamburger at mobile
- CTA buttons are appropriately sized
- Images fill container without overflow or distortion
- No content is invisibly clipped

**Detect overflowing elements programmatically:**
\`\`\`js
const overflowing = [...document.querySelectorAll('*')].filter(
  el => el.offsetWidth > document.documentElement.offsetWidth
);
console.log('Overflowing elements:', overflowing);
\`\`\`

**Tailwind breakpoints for reference:**
sm: 640px · md: 768px · lg: 1024px · xl: 1280px · 2xl: 1536px`,
    },
    {
      id: "resp-2",
      title: "Mobile navigation is fully functional",
      description:
        "Hamburger menu opens/closes correctly, all links work, menu closes on route change.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. DevTools device mode at 375px
2. Tap hamburger → menu should open
3. Tap each nav item → navigates AND menu closes
4. Tap outside menu or press Escape → menu closes
5. No items are cut off or require horizontal scrolling

**Tap target size check (WCAG 2.5.5 — min 44x44px):**
\`\`\`js
const small = [...document.querySelectorAll('a, button, [role=button]')]
  .filter(el => {
    const r = el.getBoundingClientRect();
    return r.width < 44 || r.height < 44;
  });
console.log('Undersized tap targets:', small);
\`\`\`

**Common mobile nav issues:**
- Menu stays open after route change → add router.events listener to close it
- z-index conflict → menu hidden behind hero/modal
- Body scrolls while menu is open → add overflow: hidden to body when open`,
    },
    {
      id: "resp-3",
      title: "Images are responsive — no distortion, correct srcset",
      description:
        "Images scale at all breakpoints, use next/image srcset, and don't distort or overflow.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. At 375px: images should fill their container, not overflow
2. At 1440px: images should be sharp, not pixelated
3. Inspect <img> element — it should have srcset and sizes attributes

**Correct next/image usage:**
\`\`\`jsx
import Image from 'next/image'

<div style={{ position: 'relative', width: '100%', height: '400px' }}>
  <Image
    src="/hero.jpg"
    alt="Hero image"
    fill
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1440px"
    style={{ objectFit: 'cover' }}
  />
</div>
\`\`\`

**Network check:**
DevTools > Network > Img — at 375px the browser should request an ~800px image, not a 2400px one. Wrong sizes attribute causes this.

**Contentstack assets — add domain to next.config.js:**
\`\`\`js
module.exports = {
  images: { domains: ['images.contentstack.io'] }
}
\`\`\``,
    },
    {
      id: "resp-4",
      title: "Typography scales correctly across breakpoints",
      description:
        "Heading and body sizes adapt — no unreadable tiny text on mobile or oversized text on desktop.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. Toggle through breakpoints in DevTools
2. H1: ~48-64px desktop, ~28-36px mobile
3. Body: minimum 16px on all breakpoints
4. Line length: 60-80 characters per line (50-75ch) on desktop

**Fluid typography with CSS clamp():**
\`\`\`css
/* H1: scales from 1.75rem at 320px to 3.5rem at 1440px */
h1 {
  font-size: clamp(1.75rem, 2.5vw + 1rem, 3.5rem);
  line-height: 1.1;
}

/* Body: never below 16px */
body {
  font-size: clamp(1rem, 1vw + 0.75rem, 1.125rem);
  line-height: 1.7;
}

/* Prevent overly long lines */
.prose { max-width: 70ch; }
\`\`\`

**DevTools quick check:** Inspect any text heading > Computed > font-size. Verify at both 375px and 1440px matches design.`,
    },
    {
      id: "resp-5",
      title: "Tables scroll horizontally on mobile rather than breaking layout",
      description:
        "Data tables on docs pages don't push the viewport wider — they scroll inside a wrapper.",
      sites: ["docs"],
      how: `# How to check
1. Open any docs page with a table
2. Set DevTools to 375px
3. The table should scroll left/right — NOT push the page wider

**CSS fix:**
\`\`\`css
.table-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  width: 100%;
}
table {
  min-width: 600px;
  width: 100%;
}
\`\`\`

**Auto-wrap MDX tables in Next.js:**
\`\`\`js
// In your MDX components config
const components = {
  table: ({ children }) => (
    <div className="overflow-x-auto w-full">
      <table className="min-w-[600px] w-full">{children}</table>
    </div>
  )
}
\`\`\``,
    },
    {
      id: "resp-6",
      title: "Hover-only interactions have touch equivalents",
      description: "No content is hidden exclusively behind CSS :hover on touch devices.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. DevTools Device Mode > enable Touch simulation
2. Find any component that shows content only on hover (tooltips, reveal CTAs, dropdown menus)
3. Tap/click it — the content must be accessible

**CSS media query approach — only apply hover on hover-capable devices:**
\`\`\`css
@media (hover: hover) {
  .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  }
}

/* Touch devices always show the state */
@media (hover: none) {
  .tooltip { display: block; } /* or handle via JS tap */
}
\`\`\`

**Common problem:** Nav dropdowns that only have a CSS :hover trigger — add a click/tap JavaScript handler:
\`\`\`js
dropdownTrigger.addEventListener('click', () => {
  dropdownMenu.toggleAttribute('data-open');
});
\`\`\``,
    },
    {
      id: "resp-7",
      title: "Mobile viewport height is correct (100dvh not 100vh)",
      description:
        "Full-height sections use dynamic viewport height to account for iOS Safari's browser chrome.",
      sites: ["contentstack.com"],
      how: `# Why this matters
100vh on iOS Safari includes the browser address bar height, causing full-height sections to be taller than the visible area — causing a scrollbar or cut-off.

**Fix:**
\`\`\`css
.hero {
  /* Fallback for browsers that don't support dvh */
  height: 100vh;
  /* Dynamic viewport height — accounts for mobile browser chrome */
  height: 100dvh;
}
\`\`\`

**Test in DevTools:**
1. Open DevTools Device Mode
2. Select iPhone and check "Show device frame"
3. Verify the hero/full-height section fills the viewport correctly

**Check browser support:**
https://caniuse.com/viewport-unit-variants
(dvh is supported in all modern browsers since 2023)`,
    },
  ],
};
