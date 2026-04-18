import type { UserRole } from "@/lib/constants";
import { roleSectionContent } from "@/lib/dashboard-data";

export function getSectionConfig(role: UserRole, slug?: string) {
  if (!slug) return null;
  return roleSectionContent[role]?.[slug] ?? null;
}
