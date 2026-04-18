"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type PaymentCardProps = {
  planName: string;
  amountCents: number;
  customerEmail: string;
  status?: "ACTIVE" | "PENDING" | "INACTIVE";
  tenantId?: string;
};

export function PaymentCard({
  planName,
  amountCents,
  customerEmail,
  status = "ACTIVE",
  tenantId,
}: PaymentCardProps) {
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);

    try {
      const response = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          planName,
          amountCents,
          customerEmail,
          tenantId,
        }),
      });

      const payload = await response.json();
      if (payload.checkoutUrl) {
        window.location.href = payload.checkoutUrl;
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
          <CreditCard className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-muted">Cobrança integrada</p>
          <h3 className="text-lg font-semibold text-white">{planName}</h3>
        </div>
      </div>

      <p className="text-sm leading-6 text-slate-300">
        Checkout Stripe ativo com arquitetura preparada para Mercado Pago na próxima etapa.
      </p>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm text-muted">Valor mensal</p>
        <p className="mt-1 text-2xl font-semibold text-white">
          {(amountCents / 100).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>
        <p className="mt-2 text-sm text-slate-300">
          Status atual:{" "}
          <span
            className={
              status === "ACTIVE"
                ? "text-emerald-400"
                : status === "PENDING"
                  ? "text-warning"
                  : "text-danger"
            }
          >
            {status === "ACTIVE" ? "Pago" : status === "PENDING" ? "Pendente" : "Não pago"}
          </span>
        </p>
      </div>

      <Button onClick={handleCheckout} disabled={loading}>
        {loading ? "Redirecionando..." : "Pagar agora"}
      </Button>
      <p className="text-xs text-muted">{customerEmail}</p>
    </Card>
  );
}
