import { PrismaClient, UserRole, MembershipStatus, PlanTier, PaymentProvider, SubscriptionStatus } from "@prisma/client";
import { hashPassword } from "@/services/auth/password";

const prisma = new PrismaClient();

async function main() {
  const tenant = await prisma.tenant.upsert({
    where: { slug: "fitprime-downtown" },
    update: {},
    create: {
      name: "FitPrime Downtown",
      slug: "fitprime-downtown",
      primaryColor: "#28a8ff",
      status: MembershipStatus.ACTIVE,
    },
  });

  const premiumPlan = await prisma.plan.upsert({
    where: { id: "premium-plan-seed" },
    update: {},
    create: {
      id: "premium-plan-seed",
      tenantId: tenant.id,
      name: "Premium",
      tier: PlanTier.PREMIUM,
      priceCents: 16900,
      features: ["IA", "Chat", "Analytics", "Pagamentos"],
    },
  });

  const users = [
    { name: "Lucas Martins", email: "student@fitprime.com", role: UserRole.STUDENT },
    { name: "Aline Costa", email: "coach@fitprime.com", role: UserRole.COACH },
    { name: "Ricardo Alves", email: "admin@fitprime.com", role: UserRole.ADMIN },
    { name: "Marina Rocha", email: "ultra@fitprime.com", role: UserRole.ULTRA_ADMIN, tenantId: null },
  ];

  for (const user of users) {
    const passwordHash = await hashPassword("123456");

    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        name: user.name,
        email: user.email,
        passwordHash,
        role: user.role,
        tenantId: user.tenantId === null ? undefined : tenant.id,
      },
    });
  }

  const adminUser = await prisma.user.findUniqueOrThrow({
    where: { email: "admin@fitprime.com" },
  });

  await prisma.membership.upsert({
    where: {
      tenantId_userId_role: {
        tenantId: tenant.id,
        userId: adminUser.id,
        role: UserRole.ADMIN,
      },
    },
    update: {},
    create: {
      tenantId: tenant.id,
      userId: adminUser.id,
      role: UserRole.ADMIN,
      status: MembershipStatus.ACTIVE,
    },
  });

  await prisma.subscription.create({
    data: {
      tenantId: tenant.id,
      planId: premiumPlan.id,
      provider: PaymentProvider.STRIPE,
      status: SubscriptionStatus.ACTIVE,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
