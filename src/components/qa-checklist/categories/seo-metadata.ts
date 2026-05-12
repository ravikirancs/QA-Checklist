import type { CheckCategory } from "../types";

export const seoMetadata: CheckCategory = {
  category: "SEO & Metadata",
  icon: "🔍",
  color: "#7C3AED",
  lightColor: "#F5F3FF",
  items: [
    {
      id: "seo-1",
      title: "Every page has a unique title and meta description",
      description:
        "No pages share identical titles or descriptions; none are empty or placeholder text.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
curl -s https://www.contentstack.com | grep -i "<title>\\|meta name=.description"
\`\`\`

**Next.js App Router:**
\`\`\`jsx
export const metadata = {
  title: 'Page Title | Contentstack',
  description: 'Under 160 characters.',
  openGraph: { title: '...', images: ['/og.png'] }
}
\`\`\``,
    },
    {
      id: "seo-2",
      title: "Sitemap and robots.txt are correct",
      description:
        "Sitemap includes all published pages; robots.txt allows crawling and disallows staging paths.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
\`\`\`bash
curl https://www.contentstack.com/sitemap.xml | head -30
curl https://www.contentstack.com/robots.txt
\`\`\`

**Dynamic sitemap (app/sitemap.js):**
\`\`\`js
export default async function sitemap() {
  const pages = await fetchAllPagesFromContentstack();
  return pages.map(p => ({
    url: \`https://www.contentstack.com/\${p.slug}\`,
    lastModified: p.updatedAt,
  }));
}
\`\`\``,
    },
  ],
};
