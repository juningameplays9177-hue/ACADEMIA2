import { z } from "zod";
import { updateActiveTenant } from "@/services/auth/session";

const schema = z.object({
  tenantId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const payload = schema.parse(await request.json());
    const session = await updateActiveTenant(payload.tenantId);

    return Response.json({
      success: true,
      session,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Falha ao selecionar academia.",
      },
      { status: 400 },
    );
  }
}
