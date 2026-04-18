import { prisma } from "@/lib/prisma";
import { demoUsers } from "@/lib/demo-data";
import { hashPassword } from "@/services/auth/password";
import type { UserAcademy } from "@/types/app";

function mapTenantStatus(status?: string): UserAcademy["status"] {
  if (status === "SUSPENDED") return "SUSPENDED";
  if (status === "BLOCKED") return "BLOCKED";
  return "ACTIVE";
}

export async function findUserByEmail(email: string) {
  if (!process.env.DATABASE_URL) {
    const user = demoUsers.find((item) => item.email === email);

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
      passwordHash: await hashPassword(user.password),
      academies: user.academies,
    };
  }

  return prisma.user.findUnique({
    where: { email },
    include: {
      tenant: true,
      memberships: {
        include: {
          tenant: true,
        },
      },
    },
  });
}

export function normalizeUserAcademies(user: Awaited<ReturnType<typeof findUserByEmail>>) {
  if (!user) {
    return [];
  }

  if ("academies" in user) {
    return user.academies;
  }

  const academies = user.memberships
    .map((membership) => membership.tenant)
    .filter(Boolean)
    .map((tenant) => ({
      tenantId: tenant.id,
      name: tenant.name,
      slug: tenant.slug,
      city: undefined,
      logoUrl: tenant.logoUrl ?? undefined,
      status: mapTenantStatus(tenant.status),
      membershipStatus: "ACTIVE" as const,
      planName: "Premium",
      amountCents: 16900,
    }));

  if (academies.length > 0) {
    return academies;
  }

  if (user.tenant) {
    return [
      {
        tenantId: user.tenant.id,
        name: user.tenant.name,
        slug: user.tenant.slug,
        city: undefined,
        logoUrl: user.tenant.logoUrl ?? undefined,
        status: mapTenantStatus(user.tenant.status),
      },
    ];
  }

  return [];
}
