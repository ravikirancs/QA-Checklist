import type { CheckCategory } from "../types";

export const security: CheckCategory = {
  category: "Security",
  icon: "🔒",
  color: "#DC2626",
  lightColor: "#FEF2F2",
  items: [
    {
      id: "sec-1",
      title: "HTTPS enforced, no mixed content",
      description: "HTTP redirects to HTTPS; no mixed content warnings in console.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
curl -I http://www.contentstack.com
# Should return 301 to https://
\`\`\`

**Security headers in next.config.js:**
\`\`\`js
{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
{ key: 'X-Frame-Options', value: 'DENY' },
{ key: 'X-Content-Type-Options', value: 'nosniff' }
\`\`\``,
    },
    {
      id: "sec-2",
      title: "No secrets or API keys exposed in client-side JS",
      description:
        "No management tokens, private API keys, or credentials are visible in page source or JS bundles.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
grep -r "management_token\\|api_key\\|secret" .next/static --include="*.js"
\`\`\`

**Rule:** Only use NEXT_PUBLIC_ prefix for truly public values:
\`\`\`bash
NEXT_PUBLIC_SITE_URL=...       # OK to expose
CONTENTSTACK_MANAGEMENT_TOKEN=... # NEVER expose
\`\`\``,
    },
  ],
};
