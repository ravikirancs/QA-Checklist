import type { CheckCategory } from "../types";

export const typographyContentRendering: CheckCategory = {
  category: "Typography & Content Rendering",
  icon: "✍️",
  color: "#B45309",
  lightColor: "#FFFBEB",
  badge: "Frontend",
  items: [
    {
      id: "type-1",
      title: "Long CMS content doesn't break layouts",
      description:
        "Long headings, labels, and CMS-driven strings don't overflow their containers or break grid.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
**Simulate long text in DevTools:**
1. Select a heading in Elements panel
2. Double-click the text node to edit
3. Paste a very long string (50+ words) — does the layout hold?

**CSS to prevent overflow:**
\`\`\`css
h1, h2, h3, p {
  overflow-wrap: break-word;
  word-break: break-word; /* Safari fallback */
}

/* Truncate to single line */
.card-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

/* Multi-line clamp */
.description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
\`\`\`

**Real-world test:** In Contentstack, enter an unusually long title and publish — check the page still renders correctly.`,
    },
    {
      id: "type-2",
      title: "Rich text from Contentstack uses design system styles",
      description:
        "H2, H3, lists, blockquotes, inline code, and links inside rich text have proper design system styling.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. Find a Contentstack entry with rich text using: H2, H3, ul, ol, blockquote, code, bold, italic, links
2. Open the rendered page — verify every element is styled correctly

**Common issue:** Rich text renders with browser defaults because no scoped styles are applied.

**Scoped CSS for rich text output:**
\`\`\`css
.rich-text h2 {
  font-size: 1.5rem; font-weight: 600; margin: 2rem 0 0.75rem;
}
.rich-text h3 {
  font-size: 1.25rem; font-weight: 600; margin: 1.5rem 0 0.5rem;
}
.rich-text ul {
  list-style: disc; padding-left: 1.5rem; margin: 1rem 0;
}
.rich-text ol {
  list-style: decimal; padding-left: 1.5rem; margin: 1rem 0;
}
.rich-text blockquote {
  border-left: 4px solid #4F46E5; padding-left: 1rem; color: #6b7280; font-style: italic;
}
.rich-text a {
  color: #4F46E5; text-decoration: underline;
}
.rich-text code {
  background: #f3f4f6; padding: 0.125rem 0.375rem;
  border-radius: 4px; font-family: monospace; font-size: 0.875em;
}
.rich-text pre {
  background: #1e1e2e; color: #cdd6f4; padding: 1rem;
  border-radius: 8px; overflow-x: auto;
}
\`\`\``,
    },
  ],
};
