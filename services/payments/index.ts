import { StripePaymentProvider } from "@/services/payments/stripe-provider";

export function getPaymentProvider() {
  return new StripePaymentProvider();
}
