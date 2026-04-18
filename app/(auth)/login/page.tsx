"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const demoAccounts = [
  { role: "Aluno", email: "student@fitprime.com" },
  { role: "Professor", email: "coach@fitprime.com" },
  { role: "Admin", email: "admin@fitprime.com" },
  { role: "Ultra Admin", email: "ultra@fitprime.com" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@fitprime.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message);
      }

      router.push("/select-academy");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Falha no login.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-hero-grid opacity-80" />
      <div className="relative grid w-full max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="glass-panel p-8 lg:p-12">
          <Badge>Operação premium para academias</Badge>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight text-white lg:text-5xl">
            Gestão inteligente para academias com multi-tenant, pagamentos e IA.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            O FitPrime Systems entrega experiência moderna, estrutura escalável e
            módulos especializados para aluno, professor, gestão da unidade e operação global.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              "Dashboard comercial com visual dark premium",
              "Chat em tempo real, analytics e automações",
              "Segurança com cookies HTTP-only e validação forte",
              "Arquitetura preparada para Stripe, IA e white-label",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-primary-400">
                Acesso seguro
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Entrar no painel</h2>
            </div>
            <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">E-mail</label>
              <Input value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Senha</label>
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            {error ? (
              <div className="rounded-2xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                {error}
              </div>
            ) : null}

            <Button className="w-full" disabled={isPending}>
              {isPending ? "Entrando..." : "Entrar com segurança"}
            </Button>
          </form>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center gap-2 text-primary-400">
              <Sparkles className="h-4 w-4" />
              <p className="text-sm font-medium">Contas demo</p>
            </div>
            <div className="space-y-3">
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-left transition hover:border-primary/40 hover:bg-white/5"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword("123456");
                  }}
                >
                  <span className="text-sm text-white">{account.role}</span>
                  <span className="text-xs text-muted">{account.email}</span>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
