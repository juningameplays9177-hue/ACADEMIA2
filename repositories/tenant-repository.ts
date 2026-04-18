import { MembershipStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { platformMetrics } from "@/lib/demo-data";
import { slugify } from "@/lib/utils";

type CreateTenantInput = {
  name: string;
  city?: string;
  logoUrl?: string;
};

const demoTenants = [
  {
    id: "tenant-fitprime-downtown",
    name: "FitPrime Downtown",
    slug: "fitprime-downtown",
    city: "São Paulo, SP",
    plan: "Premium",
    status: "ACTIVE",
    users: 3420,
    logoUrl: undefined,
  },
  {
    id: "tenant-fitprime-zona-sul",
    name: "FitPrime Zona Sul",
    slug: "fitprime-zona-sul",
    city: "São Paulo, SP",
    plan: "Premium",
    status: "SUSPENDED",
    users: 2210,
    logoUrl: undefined,
  },
  {
    id: "tenant-fitprime-osasco",
    name: "FitPrime Osasco",
    slug: "fitprime-osasco",
    city: "Osasco, SP",
    plan: "Premium",
    status: "ACTIVE",
    users: 1180,
    logoUrl: undefined,
  },
];

export async function listTenantsSummary() {
  if (!process.env.DATABASE_URL) {
    return demoTenants;
  }

  const tenants = await prisma.tenant.findMany({
    include: {
      memberships: true,
      subscriptions: {
        include: {
          plan: true,
        },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return tenants.map((tenant) => ({
    id: tenant.id,
    name: tenant.name,
    slug: tenant.slug,
    city: typeof tenant.whiteLabelConfig === "object" &&
      tenant.whiteLabelConfig &&
      "city" in tenant.whiteLabelConfig
      ? String(tenant.whiteLabelConfig.city)
      : undefined,
    logoUrl: tenant.logoUrl ?? undefined,
    plan: tenant.subscriptions[0]?.plan.name ?? "Sem plano",
    status: tenant.subscriptions[0]?.status ?? tenant.status,
    users: tenant.memberships.length,
  }));
}

export async function listActiveTenants() {
  const tenants = await listTenantsSummary();
  return tenants.filter((tenant) => tenant.status === "ACTIVE");
}

export async function getGlobalMetrics() {
  if (!process.env.DATABASE_URL) {
    return platformMetrics;
  }

  const [tenants, users, payments] = await Promise.all([
    prisma.tenant.count(),
    prisma.user.count(),
    prisma.payment.aggregate({
      _sum: {
        amountCents: true,
      },
      where: {
        status: "PAID",
      },
    }),
  ]);

  return {
    globalRevenue: (payments._sum.amountCents ?? 0) / 100,
    monthlyGrowth: 18.4,
    totalGyms: tenants,
    totalUsers: users,
  };
}

export async function createTenant(input: CreateTenantInput) {
  const slug = slugify(input.name);

  if (!process.env.DATABASE_URL) {
    return {
      id: `tenant-${Date.now()}`,
      name: input.name,
      slug,
      city: input.city,
      logoUrl: input.logoUrl,
      plan: "Sem plano",
      status: "ACTIVE",
      users: 0,
    };
  }

  return prisma.tenant.create({
    data: {
      name: input.name,
      slug,
      logoUrl: input.logoUrl,
      status: MembershipStatus.ACTIVE,
      whiteLabelConfig: input.city ? { city: input.city } : undefined,
    },
  });
}

export async function toggleTenantStatus(tenantId: string) {
  if (!process.env.DATABASE_URL) {
    const tenant = demoTenants.find((item) => item.id === tenantId);

    if (!tenant) {
      throw new Error("Academia não encontrada.");
    }

    return {
      ...tenant,
      status: tenant.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
    };
  }

  const tenant = await prisma.tenant.findUnique({
    where: { id: tenantId },
  });

  if (!tenant) {
    throw new Error("Academia não encontrada.");
  }

  return prisma.tenant.update({
    where: { id: tenantId },
    data: {
      status: tenant.status === MembershipStatus.ACTIVE ? MembershipStatus.SUSPENDED : MembershipStatus.ACTIVE,
    },
  });
}
