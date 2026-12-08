export function isDarkProjectHero(slug?: string): boolean {
  if (!slug) return true;
  if (
    slug === "idempiere-erp-k8s" ||
    slug === "sentrakriya-marketplace" ||
    slug === "smart-village-ecosystem" ||
    slug === "sirkular-waste-platform" ||
    slug === "light"
  ) {
    return false;
  }
  return true;
}
