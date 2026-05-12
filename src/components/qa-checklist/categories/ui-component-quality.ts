import type { CheckCategory } from "../types";

export const uiComponentQuality: CheckCategory = {
  category: "UI Component Quality",
  icon: "🧩",
  color: "#DB2777",
  lightColor: "#FDF2F8",
  badge: "Frontend",
  items: [
    {
      id: "ui-1",
      title: "Buttons have all correct states (hover, focus, active, disabled)",
      description:
        "Primary, secondary, and ghost buttons display correct visual states for all variants.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
**For every button variant test:**
1. Default — correct bg, text colour, border radius
2. Hover — colour/bg shift (force in DevTools :hov)
3. Focus — visible focus ring (press Tab to reach the button)
4. Active — press-in effect (click and hold)
5. Disabled — opacity ~50%, cursor: not-allowed, no click event fires
6. Loading — spinner visible, button not interactive

**Force states in DevTools:**
Select button in Elements panel > click :hov toggle in Styles > check each state.

**Verify disabled buttons don't fire events:**
\`\`\`js
document.querySelectorAll('button[disabled]').forEach(btn => {
  btn.addEventListener('click', () => console.error('Disabled button fired!'));
  btn.click(); // should not log anything
});
\`\`\`

**CSS — disabled state:**
\`\`\`css
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
\`\`\``,
    },
    {
      id: "ui-2",
      title: "Forms show correct validation and error states",
      description:
        "Required fields, inline error messages, and success states are visible and match Figma.",
      sites: ["contentstack.com"],
      how: `# How to check
1. Submit form without filling required fields → error state appears on each required field
2. Enter invalid email format → inline error appears below the field
3. Fix error and continue typing → error clears on change or blur
4. Successful submit → success message or redirect

**Error state CSS:**
\`\`\`css
.input-error {
  border-color: #DC2626;
}
.error-message {
  color: #DC2626;
  font-size: 0.875rem;
  margin-top: 4px;
}
\`\`\`

**ARIA — error messages must be announced to screen readers:**
\`\`\`html
<input
  id="email"
  aria-describedby="email-error"
  aria-invalid="true"
/>
<p id="email-error" role="alert">Please enter a valid email address</p>
\`\`\`

**Test with keyboard only** — Tab through, trigger errors, fix them, submit — no mouse required.`,
    },
    {
      id: "ui-3",
      title: "Modals open/close correctly and trap focus",
      description:
        "Dialogs open with animation, close on Escape/overlay click, and keyboard focus stays inside.",
      sites: ["contentstack.com"],
      how: `# How to check
1. Open modal
2. Press Tab repeatedly → focus should only cycle through elements inside the modal
3. Press Escape → modal closes
4. Click backdrop → modal closes
5. After closing → focus returns to the button that opened the modal

**Focus trap — use focus-trap library:**
\`\`\`bash
npm install focus-trap
\`\`\`
\`\`\`js
import { createFocusTrap } from 'focus-trap';
const trap = createFocusTrap('#modal', {
  initialFocus: '#modal-close-button',
  returnFocusOnDeactivate: true,
});
// When modal opens: trap.activate()
// When modal closes: trap.deactivate()
\`\`\`

**ARIA:**
\`\`\`html
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">Title</h2>
</div>
\`\`\`

**Lock body scroll:**
\`\`\`js
// On open:
document.body.style.overflow = 'hidden';
// On close:
document.body.style.overflow = '';
\`\`\``,
    },
    {
      id: "ui-4",
      title: "Tooltips and popovers don't overflow viewport edges",
      description:
        "Tooltips auto-flip direction when near screen edges and remain readable on mobile.",
      sites: ["contentstack.com", "docs"],
      how: `# How to check
1. Trigger tooltips near each viewport edge (top, right, bottom, left corners)
2. Tooltip should reposition automatically — not get clipped by viewport
3. On mobile: tap the trigger — content must be accessible without hover

**Use Floating UI (recommended — handles all auto-positioning):**
\`\`\`bash
npm install @floating-ui/react
\`\`\`
\`\`\`js
import { useFloating, autoUpdate, flip, shift } from '@floating-ui/react';

const { refs, floatingStyles } = useFloating({
  middleware: [flip(), shift({ padding: 8 })],
  whileElementsMounted: autoUpdate,
});
\`\`\`

**Manual test:**
Open tooltip in the top-right corner of the viewport → it should drop down-left, not clip off the right edge.`,
    },
    {
      id: "ui-5",
      title: "Skeleton/loading states prevent blank content areas",
      description:
        "Client-fetched content shows skeleton loaders while loading — no empty white rectangles.",
      sites: ["contentstack.com", "docs", "academy"],
      how: `# How to check
1. DevTools > Network > throttle to Slow 3G
2. Navigate to a page that fetches data client-side
3. You should see skeleton UI, not a blank area or layout flash

**Next.js App Router loading.tsx:**
\`\`\`js
// app/blog/loading.tsx — automatically shown during Suspense
export default function Loading() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 bg-gray-200 rounded w-1/2" />
      <div className="h-4 bg-gray-200 rounded" />
      <div className="h-4 bg-gray-200 rounded w-3/4" />
    </div>
  );
}
\`\`\`

**Suspense boundary:**
\`\`\`jsx
<Suspense fallback={<CardSkeleton />}>
  <BlogList />
</Suspense>
\`\`\``,
    },
    {
      id: "ui-6",
      title: "Dark mode (if applicable) has no hardcoded light-mode colours",
      description:
        "All components respond correctly to dark mode toggle — no white-on-white or invisible icons.",
      sites: ["contentstack.com", "docs"],
      how: `# How to check
**Force dark mode in DevTools without changing OS setting:**
DevTools > More tools > Rendering > "Emulate CSS media feature: prefers-color-scheme" → dark

**Visual audit:**
- White text on white background?
- Dark icons invisible on dark bg?
- Borders/shadows visible?
- Images with white bg look out of place?

**Find hardcoded colours in code:**
\`\`\`bash
grep -r "color: #\\|background: #\\|background-color: #" ./components ./styles --include="*.css" --include="*.tsx"
\`\`\`

**Correct pattern — always use CSS custom properties:**
\`\`\`css
:root {
  --color-bg: #ffffff;
  --color-text: #111111;
  --color-border: #e5e7eb;
}
[data-theme='dark'] {
  --color-bg: #111111;
  --color-text: #f5f5f5;
  --color-border: #374151;
}
.card {
  background: var(--color-bg);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}
\`\`\``,
    },
  ],
};
