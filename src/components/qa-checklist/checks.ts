import type { CheckCategory } from "./types";
import { accessibility } from "./categories/accessibility";
import { analyticsMonitoring } from "./categories/analytics-monitoring";
import { buildDeployment } from "./categories/build-deployment";
import { contentCms } from "./categories/content-cms";
import { crossBrowserTesting } from "./categories/cross-browser-testing";
import { performance } from "./categories/performance";
import { responsiveDesign } from "./categories/responsive-design";
import { security } from "./categories/security";
import { seoMetadata } from "./categories/seo-metadata";
import { typographyContentRendering } from "./categories/typography-content-rendering";
import { uiComponentQuality } from "./categories/ui-component-quality";
import { visualTestingVsFigma } from "./categories/visual-testing-vs-figma";

export const CHECKS: CheckCategory[] = [
  visualTestingVsFigma,
  responsiveDesign,
  crossBrowserTesting,
  uiComponentQuality,
  typographyContentRendering,
  contentCms,
  buildDeployment,
  performance,
  seoMetadata,
  accessibility,
  security,
  analyticsMonitoring,
];

export const PRIORITY_SITES = {
  "contentstack.com": { label: "contentstack.com", color: "#4F46E5", bg: "#EEF2FF" },
  docs: { label: "Docs", color: "#059669", bg: "#ECFDF5" },
  academy: { label: "Academy", color: "#D97706", bg: "#FFFBEB" },
} as const;

export const BADGE = { color: "#DB2777", bg: "#FDF2F8", border: "#DB277733" };
