import type { CheckCategory } from "../types";

export const buildDeployment: CheckCategory = {
  category: "Build & Deployment",
  icon: "🚀",
  color: "#059669",
  lightColor: "#ECFDF5",
  items: [
    {
      id: "build-1",
      title: "GitHub Actions CI pipeline passes (including visual tests)",
      description:
        "Lint, type-check, build, and Playwright visual regression tests all pass on the production branch.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
GitHub repo > Actions tab > find the latest main/production run — all jobs green ✅

**Run locally before pushing:**
\`\`\`bash
npm run lint
npm run type-check
npm run build
npx playwright test  # visual regression
\`\`\`

**Add visual regression to CI workflow:**
\`\`\`yaml
- name: Visual regression tests
  run: npx playwright test
  env:
    CI: true
\`\`\``,
    },
    {
      id: "build-2",
      title: "Environment variables are configured for all properties",
      description:
        "All Contentstack tokens, analytics keys, and feature flags are present in each deployment environment.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
Vercel > Project > Settings > Environment Variables — all keys from .env.example present for Production.

**GitHub Actions secrets:**
\`\`\`yaml
env:
  CONTENTSTACK_API_KEY: \${{ secrets.CONTENTSTACK_API_KEY }}
  CONTENTSTACK_DELIVERY_TOKEN: \${{ secrets.CONTENTSTACK_DELIVERY_TOKEN }}
\`\`\`

**Test locally with production vars:**
\`\`\`bash
cp .env.production .env.local && npm run build
\`\`\``,
    },
    {
      id: "build-3",
      title: "No build errors or oversized bundles",
      description:
        "Next.js build output shows 0 errors; no pages exceed 200kB first load JS.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
npm run build 2>&1 | tee build.log
grep -i "error\\|warn" build.log
\`\`\`

Next.js prints a page size table after build. Pages >200kB first load JS should be investigated.

**Bundle analyser:**
\`\`\`bash
npm install -D @next/bundle-analyzer
ANALYZE=true npm run build
\`\`\``,
    },
  ],
};
