export type SiteId = "contentstack.com" | "docs" | "academy";

export type CheckItem = {
  id: string;
  title: string;
  description: string;
  sites: SiteId[];
  how: string;
};

export type CheckCategory = {
  category: string;
  icon: string;
  color: string;
  lightColor: string;
  badge?: string;
  items: CheckItem[];
};
