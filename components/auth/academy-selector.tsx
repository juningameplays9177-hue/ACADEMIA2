"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, KeyRound, Lock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { AppSession, UserAcademy } from "@/types/app";

type AcademySelectorProps = {
  session: AppSession;
  academies?: UserAcademy[];
};

function membershipTone(status?: UserAcademy["membershipStatus"]) {
  if (status === "PENDING") {
    return "bg-warning/10 text-warning";
  }

  if (status === "INACTIVE") {
    return "bg-danger/10 text-danger";
  }

  return "bg-emerald-500/10 text-emerald-400";
}

function membershipLabel(status?: UserAcademy["membershipStatus"]) {
  if (status === "PENDING") return "Pendente";
  if (status === "INACTIVE") return "Inativo";
  return "Ativo";
}

export function AcademySelector({ session, academies: academiesProp }: AcademySelectorProps) {
  const router = useRouter();
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [requestText, setRequestText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const academies = useMemo(
    () => academiesProp ?? session.academies ?? [],
    [academiesProp, session.academies],
  );

  async function handleEnter(tenantId: string) {
    setIsPending(true);
    setError(null);

    try {
      const response = await fetch("/api/session/select-academy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tenantId }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message);
      }

      const academy = academies.find((item) => item.tenantId === tenantId);

      if (session.role === "STUDENT" && academy?.membershipStatus !== "ACTIVE") {
        router.push("/student/payments");
      } else {
        router.push("/dashboard");
      }

      router.refresh();
    } catch (selectionError) {
      setError(selectionError instanceof Error ? selectionError.message : "Falha ao entrar na academia.");
    } finally {
      setIsPending(false);
    }
  }

  function handleRequestSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setRequestText("");
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Badge>Seleção obrigatória de academia</Badge>
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Escolha a academia antes de acessar o sistema.
          </h1>
          <p className="max-w-3xl text-base leading-7 text-slate-300">
            Cada acesso precisa definir explicitamente qual unidade ficará ativa na sua sessão,
            garantindo isolamento total dos dados entre academias.
          </p>
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      ) : null}

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {academies.map((academy) => {
          const disabled = academy.status !== "ACTIVE";
          const isSelected = selectedTenantId === academy.tenantId;

          return (
            <Card
              key={academy.tenantId}
              className={`group flex h-full flex-col justify-between gap-6 p-6 transition duration-300 ${
                disabled ? "opacity-70" : "hover:-translate-y-1"
              } ${isSelected ? "border-primary/50 shadow-glow" : ""}`}
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary-400">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-white">{academy.name}</h2>
                      <p className="text-sm text-muted">{academy.city ?? "Local não informado"}</p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      academy.status === "ACTIVE"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-danger/10 text-danger"
                    }`}
                  >
                    {academy.status === "ACTIVE" ? "Ativa" : "Indisponível"}
                  </span>
                </div>

                <p className="text-sm leading-6 text-slate-300">
                  Ambiente isolado por tenant com experiência dedicada e dados próprios da unidade.
                </p>

                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${membershipTone(
                    academy.membershipStatus,
                  )}`}
                >
                  {academy.membershipStatus === "ACTIVE"
                    ? "✅ Ativo"
                    : academy.membershipStatus === "PENDING"
                      ? "⚠️ Pendente"
                      : "❌ Inativo"}
                </span>
              </div>

              <div className="space-y-3">
                <Button
                  className="w-full justify-between"
                  disabled={disabled || isPending}
                  onClick={() => {
                    setSelectedTenantId(academy.tenantId);
                    void handleEnter(academy.tenantId);
                  }}
                >
                  {disabled
                    ? "Academia indisponível"
                    : session.role === "STUDENT" && academy.membershipStatus !== "ACTIVE"
                      ? "Regularizar mensalidade"
                      : "Entrar na academia"}
                  {!disabled ? <ArrowRight className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                </Button>
                <p className="text-xs text-muted">
                  Status do usuário: {membershipLabel(academy.membershipStatus)}
                </p>
              </div>
            </Card>
          );
        })}
      </section>

      {academies.length === 0 ? (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-slate-300">
          Você ainda não possui vínculo com nenhuma academia. Use um código ou solicite acesso.
        </div>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted">Acesso por convite</p>
              <h3 className="text-xl font-semibold text-white">Entrar com código da academia</h3>
            </div>
          </div>
          <Input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Ex.: FITPRIME-2026"
          />
          <Button variant="secondary" className="w-full">
            Validar código
          </Button>
        </Card>

        <Card className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
              <Send className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted">Novo vínculo</p>
              <h3 className="text-xl font-semibold text-white">Solicitar acesso a uma academia</h3>
            </div>
          </div>
          <form className="space-y-4" onSubmit={handleRequestSubmit}>
            <Input
              value={requestText}
              onChange={(event) => setRequestText(event.target.value)}
              placeholder="Digite o nome da academia ou observação"
            />
            <Button variant="secondary" className="w-full" type="submit">
              Enviar solicitação
            </Button>
          </form>
        </Card>
      </section>
    </div>
  );
}
