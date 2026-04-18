import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

type AuditInput = {
  tenantId?: string;
  actorId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  payload?: Prisma.InputJsonValue;
};

export async function createAuditLog(input: AuditInput) {
  if (!process.env.DATABASE_URL) {
    return {
      id: `audit-${Date.now()}`,
      ...input,
    };
  }

  return prisma.auditLog.create({
    data: {
      tenantId: input.tenantId,
      actorId: input.actorId,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      payload: input.payload,
    },
  });
}
