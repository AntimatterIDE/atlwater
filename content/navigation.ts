import { hasQualityContent } from "@/content/quality";
import { primaryNav, type NavItem } from "@/content/site";

export function getPrimaryNavItems(): NavItem[] {
  return primaryNav.filter((item) => {
    if (item.href === "/quality") {
      return hasQualityContent();
    }
    if (item.gated) {
      return false;
    }
    return true;
  });
}

export function getFooterNavItems(): NavItem[] {
  const items = getPrimaryNavItems();
  return [
    ...items,
    { href: "/privacy", label: "Privacy" },
  ];
}
