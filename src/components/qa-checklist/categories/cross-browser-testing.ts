import type { CheckCategory } from "../types";

export const crossBrowserTesting: CheckCategory = {
  category: "Cross-Browser Testing",
  icon: "🌐",
  color: "#0D9488",
  lightColor: "#F0FDFA",
  badge: "Frontend",
  items: [
    {
      id: "browser-1",
      title: "Tested in Chrome, Firefox, and Safari (latest versions)",
      description:
        "All key pages render correctly and are fully functional in all three major browsers.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# Pages to test in each browser
- Homepage
- A blog/content page
- Docs landing and a doc article
- Academy landing
- Any page with forms

**What to check in each browser:**
- Layout integrity (flex/grid)
- Font loading and rendering
- Animations and transitions
- Form submission and validation
- Video/embed playback
- Navigation dropdowns

**Playwright cross-browser automated tests:**
\`\`\`bash
npx playwright test --project=chromium --project=firefox --project=webkit
\`\`\`

\`\`\`js
// playwright.config.ts
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
]
\`\`\`

**BrowserStack Live** — real browsers without local installs:
https://live.browserstack.com`,
    },
    {
      id: "browser-2",
      title: "Safari-specific rendering issues are resolved",
      description:
        "Flexbox gaps, sticky positioning, backdrop-filter, :focus-visible, and viewport height all work in Safari.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# Common Safari issues and fixes

**1. Flexbox gap (requires Safari 14.1+):**
\`\`\`css
/* For Safari <14.1 fallback: */
.flex-row > * + * { margin-left: 16px; }
\`\`\`

**2. position: sticky broken inside overflow: hidden:**
\`\`\`css
/* Remove overflow: hidden from the sticky element's parent */
\`\`\`

**3. backdrop-filter needs -webkit prefix:**
\`\`\`css
.glass {
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
\`\`\`

**4. :focus-visible polyfill for Safari <15.4:**
\`\`\`css
a:focus { outline: 2px solid blue; }
a:focus:not(:focus-visible) { outline: none; }
\`\`\`

**5. 100vh includes browser chrome on mobile Safari:**
\`\`\`css
.hero { height: 100vh; height: 100dvh; }
\`\`\`

**6. Date/time input — Safari shows plain text not datepicker:**
Use a JS date picker library instead of native <input type="date"> if consistent UI is needed.

\`\`\`bash
# Run Playwright webkit tests to catch Safari issues in CI
npx playwright test --project=webkit
\`\`\``,
    },
    {
      id: "browser-3",
      title: "CSS Grid and Flexbox layouts render consistently",
      description:
        "Grid/Flex layouts are visually identical across Chrome, Firefox, and Safari — no collapsed columns.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. Open same page in Chrome and Firefox side by side
2. Compare card grids, feature sections, sidebar+content layouts
3. Firefox has the best CSS Grid inspector — use it

**Firefox Grid Inspector:**
DevTools > Elements > click the "grid" badge next to any grid container

**Common cross-browser grid issues:**
\`\`\`css
/* Problem: children with large content push past 1fr column */
.grid { grid-template-columns: 1fr 1fr; }

/* Fix: use minmax to prevent overflow */
.grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
\`\`\`

**Check caniuse.com for any advanced CSS before using:**
https://caniuse.com

**Playwright cross-browser visual comparison:**
\`\`\`js
test.describe('cross-browser', () => {
  for (const browser of ['chromium', 'firefox', 'webkit']) {
    test(\`homepage looks correct in \${browser}\`, async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveScreenshot(\`home-\${browser}.png\`);
    });
  }
});
\`\`\``,
    },
    {
      id: "browser-4",
      title: "Web fonts load correctly and show no FOUT",
      description:
        "Custom fonts display in all browsers — no flash of unstyled text, no permanent fallback font.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. DevTools > Network > filter by Font
2. Reload page — .woff2 files should load with 200 status
3. Throttle to Slow 3G — check if FOUT appears (brief fallback font flash)

**Prevent FOUT:**
\`\`\`css
@font-face {
  font-family: 'BrandFont';
  src: url('/fonts/BrandFont.woff2') format('woff2');
  font-display: swap; /* or 'optional' to eliminate CLS */
}
\`\`\`

**Next.js font optimisation (recommended — inlines @font-face and preloads):**
\`\`\`js
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], display: 'swap' });
\`\`\`

**Preload critical fonts manually:**
\`\`\`html
<link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin />
\`\`\`

**Firefox note:** Renders font hinting more aggressively — thin fonts (weight 300) may appear heavier. Test both.`,
    },
    {
      id: "browser-5",
      title: "Windows/PC rendering checked alongside macOS",
      description:
        "Fonts, scrollbars, and colours look correct on Windows Chrome/Edge — not just macOS.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# Why this matters
Windows and macOS render fonts differently. Scrollbars on Windows are visible and consume layout space (unlike overlay scrollbars on macOS), which can cause layout shifts.

**Scrollbar fix — prevent layout shift:**
\`\`\`css
html {
  overflow-y: scroll; /* always reserve scrollbar space */
  scrollbar-gutter: stable; /* modern browsers */
}
\`\`\`

**Custom scrollbar styling for Windows:**
\`\`\`css
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #888; border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: #555; }
\`\`\`

**Testing without a Windows machine:**
- BrowserStack: https://live.browserstack.com
- GitHub Actions on windows-latest runner:
\`\`\`yaml
runs-on: windows-latest
\`\`\``,
    },
    {
      id: "browser-6",
      title: "JavaScript APIs have polyfills or fallbacks for supported baseline",
      description:
        "No cutting-edge JS APIs used without polyfills for browsers in the browserslist target.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
# What browser targets does Next.js use?
cat .browserslistrc
# or check package.json > "browserslist"
\`\`\`

**APIs Next.js does NOT auto-polyfill (check manually):**
- IntersectionObserver
- ResizeObserver
- AbortController
- CSS Container Queries (JS detection)

**Check if an API needs a polyfill:**
https://caniuse.com

**Add polyfills in Next.js:**
\`\`\`js
// pages/_app.tsx
if (typeof IntersectionObserver === 'undefined') {
  require('intersection-observer');
}
\`\`\`

**Bundle analyser — find what's in your JS:**
\`\`\`bash
npm install -D @next/bundle-analyzer
ANALYZE=true npm run build
\`\`\``,
    },
  ],
};
