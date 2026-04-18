import { z } from "zod";
import { getPaymentProvider } from "@/services/payments";
import { createAuditLog } from "@/services/audit-service";

const schema = z.object({
  tenantId: z.string().optional(),
  planName: z.string().min(1),
  amountCents: z.number().int().positive(),
  customerEmail: z.string().email(),
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const provider = getPaymentProvider();

  const checkout = await provider.createCheckout({
    ...payload,
    successUrl: `${process.env.APP_URL ?? "http://localhost:3000"}/student/payments?success=1`,
    cancelUrl: `${process.env.APP_URL ?? "http://localhost:3000"}/student/payments?canceled=1`,
  });

  await createAuditLog({
    tenantId: payload.tenantId,
    action: "payment.checkout.created",
    entityType: "Checkout",
    payload: {
      provider: checkout.provider,
      planName: payload.planName,
      amountCents: payload.amountCents,
    },
  });

  return Response.json(checkout);
}
