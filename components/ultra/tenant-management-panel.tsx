"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, Power, PowerOff, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type TenantSummary = {
  id: string;
  name: string;
  slug?: string;
  city?: string;
  logoUrl?: string;
  plan: string;
  status: string;
  users: number;
};

type TenantManagementPanelProps = {
  tenants: TenantSummary[];
};

export function TenantManagementPanel({ tenants }: TenantManagementPanelProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/ultra/tenants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          city,
          logoUrl,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message);
      }

      setName("");
      setCity("");
      setLogoUrl("");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Falha ao criar academia.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggle(tenantId: string) {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/ultra/tenants", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tenantId }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message);
      }

      router.refresh();
    } catch (toggleError) {
      setError(toggleError instanceof Error ? toggleError.message : "Falha ao alterar a academia.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
            <Plus className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted">Expansão da rede</p>
            <h3 className="text-xl font-semibold text-white">Adicionar nova academia</h3>
          </div>
        </div>

        <form className="grid gap-4 md:grid-cols-3" onSubmit={handleCreate}>
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Nome da academia"
          />
          <Input
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Cidade / local"
          />
          <Input
            value={logoUrl}
            onChange={(event) => setLogoUrl(event.target.value)}
            placeholder="URL da logo (opcional)"
          />
          <div className="md:col-span-3">
            <Button type="submit" disabled={isSubmitting} className="gap-2">
              <Plus className="h-4 w-4" />
              Criar academia
            </Button>
          </div>
        </form>

        {error ? (
          <div className="rounded-2xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </div>
        ) : null}
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        {tenants.map((tenant) => {
          const isActive = tenant.status === "ACTIVE";

          return (
            <Card key={tenant.id} className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary-400">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{tenant.name}</h3>
                    <p className="text-sm text-muted">
                      {tenant.city ?? "Local não informado"} • {tenant.plan}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    isActive ? "bg-emerald-500/10 text-emerald-400" : "bg-danger/10 text-danger"
                  }`}
                >
                  {isActive ? "Ligada" : "Desligada"}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-muted">Usuários</p>
                  <p className="mt-1 text-xl font-semibold text-white">{tenant.users}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-muted">Slug</p>
                  <p className="mt-1 text-sm font-medium text-white">{tenant.slug ?? "-"}</p>
                </div>
              </div>

              <Button
                variant={isActive ? "secondary" : "primary"}
                className="w-full gap-2"
                disabled={isSubmitting}
                onClick={() => void handleToggle(tenant.id)}
              >
                {isActive ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                {isActive ? "Desligar academia" : "Ligar academia"}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
