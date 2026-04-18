import type { PaymentCheckoutInput, PaymentCheckoutResult } from "@/services/payments/types";

export interface PaymentProvider {
  createCheckout(input: PaymentCheckoutInput): Promise<PaymentCheckoutResult>;
  handleWebhook(payload: string, signature?: string): Promise<{ received: boolean }>;
}
