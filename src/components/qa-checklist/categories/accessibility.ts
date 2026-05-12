import type { CheckCategory } from "../types";

export const accessibility: CheckCategory = {
  category: "Accessibility",
  icon: "♿",
  color: "#0EA5E9",
  lightColor: "#F0F9FF",
  items: [
    {
      id: "a11y-1",
      title: "All images have appropriate alt text",
      description: 'Meaningful images have descriptive alt text; decorative images use alt="".',
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
npx @axe-core/cli https://www.contentstack.com --tags wcag2a
\`\`\`

**axe DevTools Chrome extension:**
https://chrome.google.com/webstore/detail/axe-devtools/lhdoppojpmngadmnindnejefpokejbdd`,
    },
    {
      id: "a11y-2",
      title: "Colour contrast meets WCAG AA (4.5:1 normal, 3:1 large text)",
      description: "All text has sufficient contrast in both light and dark mode.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
DevTools: inspect text element > click colour swatch in Styles > shows contrast ratio.

**Bulk audit:**
\`\`\`bash
npx @axe-core/cli https://www.contentstack.com --tags wcag2aa
\`\`\`

**Online tool:** https://webaim.org/resources/contrastchecker/`,
    },
    {
      id: "a11y-3",
      title: "Keyboard navigation works with visible focus indicators",
      description:
        "All interactive elements are Tab-reachable with clearly visible focus rings.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
Tab through the entire page — every link/button/input should be reachable and show a clear focus ring.

**Never globally remove outlines:**
\`\`\`css
/* BAD */
* { outline: none; }

/* GOOD */
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
\`\`\``,
    },
  ],
};
