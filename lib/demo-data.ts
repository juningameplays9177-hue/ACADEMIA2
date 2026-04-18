import { UserRole } from "@/lib/constants";
import type { UserAcademy } from "@/types/app";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatarUrl: string;
  academies: UserAcademy[];
};

export const demoUsers: DemoUser[] = [
  {
    id: "student-demo",
    name: "Lucas Martins",
    email: "student@fitprime.com",
    password: "123456",
    role: "STUDENT",
    avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
    academies: [
      {
        tenantId: "tenant-fitprime-downtown",
        name: "FitPrime Downtown",
        slug: "fitprime-downtown",
        city: "São Paulo, SP",
        status: "ACTIVE",
        membershipStatus: "ACTIVE",
        planName: "Premium",
        amountCents: 16900,
      },
      {
        tenantId: "tenant-fitprime-zona-sul",
        name: "FitPrime Zona Sul",
        slug: "fitprime-zona-sul",
        city: "São Paulo, SP",
        status: "SUSPENDED",
        membershipStatus: "INACTIVE",
        planName: "Premium",
        amountCents: 16900,
      },
    ],
  },
  {
    id: "coach-demo",
    name: "Aline Costa",
    email: "coach@fitprime.com",
    password: "123456",
    role: "COACH",
    avatarUrl: "https://avatars.githubusercontent.com/u/2?v=4",
    academies: [
      {
        tenantId: "tenant-fitprime-downtown",
        name: "FitPrime Downtown",
        slug: "fitprime-downtown",
        city: "São Paulo, SP",
        status: "ACTIVE",
        membershipStatus: "ACTIVE",
        planName: "Premium",
        amountCents: 16900,
      },
      {
        tenantId: "tenant-fitprime-osasco",
        name: "FitPrime Osasco",
        slug: "fitprime-osasco",
        city: "Osasco, SP",
        status: "ACTIVE",
        membershipStatus: "PENDING",
        planName: "Premium",
        amountCents: 16900,
      },
    ],
  },
  {
    id: "admin-demo",
    name: "Ricardo Alves",
    email: "admin@fitprime.com",
    password: "123456",
    role: "ADMIN",
    avatarUrl: "https://avatars.githubusercontent.com/u/3?v=4",
    academies: [
      {
        tenantId: "tenant-fitprime-downtown",
        name: "FitPrime Downtown",
        slug: "fitprime-downtown",
        city: "São Paulo, SP",
        status: "ACTIVE",
        membershipStatus: "ACTIVE",
        planName: "Premium",
        amountCents: 49900,
      },
    ],
  },
  {
    id: "ultra-demo",
    name: "Marina Rocha",
    email: "ultra@fitprime.com",
    password: "123456",
    role: "ULTRA_ADMIN",
    avatarUrl: "https://avatars.githubusercontent.com/u/4?v=4",
    academies: [],
  },
];

export const platformMetrics = {
  globalRevenue: 412800,
  monthlyGrowth: 18.4,
  totalGyms: 48,
  totalUsers: 18420,
};
