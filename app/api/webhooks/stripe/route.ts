import { getPaymentProvider } from "@/services/payments";
import { createAuditLog } from "@/services/audit-service";

export async function POST(request: Request) {
  const payload = await request.text();
  const signature = request.headers.get("stripe-signature") ?? undefined;
  const provider = getPaymentProvider();

  const result = await provider.handleWebhook(payload, signature);

  await createAuditLog({
    action: "stripe.webhook.received",
    entityType: "StripeEvent",
    payload: {
      signaturePresent: Boolean(signature),
    },
  });

  return Response.json(result);
}
