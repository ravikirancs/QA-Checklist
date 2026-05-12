import type { CheckCategory } from "../types";

export const analyticsMonitoring: CheckCategory = {
  category: "Analytics & Monitoring",
  icon: "📊",
  color: "#EA580C",
  lightColor: "#FFF7ED",
  items: [
    {
      id: "analytics-1",
      title: "Page views and conversion events are tracked",
      description:
        "Analytics fires on all three properties for page views, CTA clicks, and form submissions.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. Install GA Debugger Chrome extension
2. Visit the site — check GA4 DebugView (Admin > DebugView) for real-time events

**Next.js route change tracking:**
\`\`\`js
useEffect(() => {
  router.events.on('routeChangeComplete', (url) => trackPageView(url));
}, [router.events]);
\`\`\``,
    },
    {
      id: "analytics-2",
      title: "Error monitoring captures and alerts on client/server errors",
      description:
        "Sentry (or equivalent) is installed and capturing errors across all three properties.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
grep -r "@sentry" ./package.json
\`\`\`

**Setup:**
\`\`\`bash
npx @sentry/wizard@latest -i nextjs
\`\`\`

**Test error capture:**
\`\`\`js
throw new Error("Sentry integration test");
// Check Sentry dashboard > Issues
\`\`\``,
    },
  ],
};
