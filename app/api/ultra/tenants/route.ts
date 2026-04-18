import { z } from "zod";
import { createAuditLog } from "@/services/audit-service";
import { createTenant, toggleTenantStatus } from "@/repositories/tenant-repository";
import { getSession } from "@/services/auth/session";

const createTenantSchema = z.object({
  name: z.string().min(3),
  city: z.string().optional(),
  logoUrl: z.string().url().optional().or(z.literal("")),
});

const toggleTenantSchema = z.object({
  tenantId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const session = await getSession();
    const payload = createTenantSchema.parse(await request.json());
    const tenant = await createTenant({
      name: payload.name,
      city: payload.city,
      logoUrl: payload.logoUrl || undefined,
    });

    await createAuditLog({
      actorId: session?.userId,
      action: "tenant.created",
      entityType: "Tenant",
      entityId: tenant.id,
      payload: {
        name: tenant.name,
        slug: "slug" in tenant ? tenant.slug : undefined,
      },
    });

    return Response.json({
      success: true,
      tenant,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Falha ao criar academia.",
      },
      { status: 400 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getSession();
    const payload = toggleTenantSchema.parse(await request.json());
    const tenant = await toggleTenantStatus(payload.tenantId);

    await createAuditLog({
      actorId: session?.userId,
      tenantId: tenant.id,
      action: "tenant.status.toggled",
      entityType: "Tenant",
      entityId: tenant.id,
      payload: {
        status: tenant.status,
      },
    });

    return Response.json({
      success: true,
      tenant,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Falha ao atualizar academia.",
      },
      { status: 400 },
    );
  }
}
