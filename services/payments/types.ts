export type PaymentCheckoutInput = {
  tenantId?: string;
  planName: string;
  amountCents: number;
  customerEmail: string;
  successUrl: string;
  cancelUrl: string;
};

export type PaymentCheckoutResult = {
  provider: "stripe";
  checkoutUrl: string;
  sessionId?: string;
};
