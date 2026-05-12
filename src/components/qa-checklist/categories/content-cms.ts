import type { CheckCategory } from "../types";

export const contentCms: CheckCategory = {
  category: "Content & CMS",
  icon: "📄",
  color: "#4F46E5",
  lightColor: "#EEF2FF",
  items: [
    {
      id: "cms-1",
      title: "Published entries render correctly on the front-end",
      description:
        "All published Contentstack entries appear on staging/production exactly as authored.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. Contentstack > Content > Entries > filter by Published
2. Copy the URL slug from an entry
3. Visit that path on staging/production
4. Confirm content matches the CMS

**CLI check:**
\`\`\`bash
curl -s https://www.contentstack.com/your-slug | grep -i "your-expected-title"
\`\`\`

**Trigger ISR revalidation if content is stale:**
\`\`\`bash
curl -X POST "https://your-site.com/api/revalidate?secret=TOKEN&path=/your-slug"
\`\`\``,
    },
    {
      id: "cms-2",
      title: "Draft content does NOT appear on production",
      description:
        "Draft entries are never served to production — only Published entries via the delivery token.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. Create or find a draft entry in Contentstack
2. Visit its slug on production — should return 404

**Code check — ensure environment is 'production':**
\`\`\`js
const Stack = Contentstack.Stack({
  api_key: process.env.CONTENTSTACK_API_KEY,
  delivery_token: process.env.CONTENTSTACK_DELIVERY_TOKEN,
  environment: 'production' // Must NOT be 'preview'
});
\`\`\``,
    },
    {
      id: "cms-3",
      title: "Embedded assets in rich text load without 404s",
      description:
        "Images, videos, and embeds inside Contentstack rich text fields display correctly.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. DevTools > Network > filter by Img
2. Load pages with rich text — look for 404 image requests
3. Asset URLs should point to images.contentstack.io and return 200

**Check assets on CDN:**
\`\`\`bash
curl -I https://images.contentstack.io/v3/assets/YOUR_ASSET_PATH
# Should return 200
\`\`\``,
    },
  ],
};
