import Stripe from "stripe";
import { env } from "@/lib/env";
import type { PaymentProvider } from "@/services/payments/payment-provider";
import type { PaymentCheckoutInput, PaymentCheckoutResult } from "@/services/payments/types";

function getStripeClient() {
  if (!env.STRIPE_SECRET_KEY) {
    return null;
  }

  return new Stripe(env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-03-25.dahlia",
  });
}

export class StripePaymentProvider implements PaymentProvider {
  async createCheckout(input: PaymentCheckoutInput): Promise<PaymentCheckoutResult> {
    const stripe = getStripeClient();

    if (!stripe) {
      return {
        provider: "stripe",
        checkoutUrl: `${input.successUrl}?mockCheckout=1`,
      };
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      customer_email: input.customerEmail,
      line_items: [
        {
          price_data: {
            currency: "brl",
            recurring: {
              interval: "month",
            },
            product_data: {
              name: input.planName,
            },
            unit_amount: input.amountCents,
          },
          quantity: 1,
        },
      ],
      metadata: {
        tenantId: input.tenantId ?? "",
      },
    });

    return {
      provider: "stripe",
      checkoutUrl: session.url ?? input.successUrl,
      sessionId: session.id,
    };
  }

  async handleWebhook(payload: string, signature?: string) {
    const stripe = getStripeClient();

    if (!stripe || !env.STRIPE_WEBHOOK_SECRET || !signature) {
      return { received: true };
    }

    stripe.webhooks.constructEvent(payload, signature, env.STRIPE_WEBHOOK_SECRET);
    return { received: true };
  }
}
