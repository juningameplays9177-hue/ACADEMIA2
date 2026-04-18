import { getSession } from "@/services/auth/session";
import { headers } from "next/headers";
import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import type { TenantContext } from "@/types/app";

export async function resolveTenantContext(): Promise<TenantContext> {
  const session = await getSession();
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "";
  const slugHeader = headerStore.get("x-tenant-slug");

  const normalizedHost = host.split(":")[0].toLowerCase();
  const subdomain = normalizedHost.split(".")[0];
  const activeAcademy = session?.academies.find((academy) => academy.tenantId === session.activeTenantId);
  const candidateSlug =
    activeAcademy?.slug ||
    slugHeader ||
    (subdomain && !["localhost", "www"].includes(subdomain) ? subdomain : undefined);

  if (!env.DATABASE_URL) {
    return {
      tenantId: activeAcademy?.tenantId ?? "tenant-fitprime-downtown",
      tenantSlug: candidateSlug ?? env.DEFAULT_TENANT_SLUG,
      tenantName: activeAcademy?.name ?? "FitPrime Downtown",
      domain: normalizedHost,
      status: activeAcademy?.status ?? "ACTIVE",
    };
  }

  const tenant = await prisma.tenant.findFirst({
    where: {
      OR: [
        candidateSlug ? { slug: candidateSlug } : undefined,
        normalizedHost ? { domain: normalizedHost } : undefined,
        { slug: env.DEFAULT_TENANT_SLUG },
      ].filter(Boolean) as { slug?: string; domain?: string }[],
    },
  });

  return {
    tenantId: tenant?.id,
    tenantSlug: tenant?.slug ?? env.DEFAULT_TENANT_SLUG,
    tenantName: tenant?.name ?? "FitPrime Downtown",
    domain: tenant?.domain ?? normalizedHost,
    status: tenant?.status === "SUSPENDED" ? "SUSPENDED" : tenant?.status === "BLOCKED" ? "BLOCKED" : "ACTIVE",
  };
}
