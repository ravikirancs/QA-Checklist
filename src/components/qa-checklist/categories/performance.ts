import type { CheckCategory } from "../types";

export const performance: CheckCategory = {
  category: "Performance",
  icon: "⚡",
  color: "#D97706",
  lightColor: "#FFFBEB",
  items: [
    {
      id: "perf-1",
      title: "Core Web Vitals pass (LCP < 2.5s, CLS < 0.1, INP < 200ms)",
      description: "Key performance metrics meet Google's thresholds on all major pages.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
npx lighthouse https://www.contentstack.com --output=html --output-path=./qa/lighthouse.html
\`\`\`

**PageSpeed Insights:** https://pagespeed.web.dev/

**Lighthouse CI in GitHub Actions:**
\`\`\`yaml
- name: Lighthouse CI
  run: |
    npm install -g @lhci/cli
    lhci autorun
\`\`\``,
    },
    {
      id: "perf-2",
      title: "Images optimised with next/image (WebP/AVIF, correct sizes)",
      description:
        "All images use next/image, serve WebP format, and sizes attribute is correctly configured.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
DevTools > Network > filter Img — type column should show webp or avif.

**Find raw img tags (should use next/image):**
\`\`\`bash
grep -r "<img " ./pages ./components --include="*.tsx"
\`\`\`

**Correct usage:**
\`\`\`jsx
import Image from 'next/image'
<Image
  src="/hero.jpg" alt="Hero"
  fill
  sizes="(max-width: 768px) 100vw, 1440px"
  style={{ objectFit: 'cover' }}
  priority
/>
\`\`\``,
    },
  ],
};
