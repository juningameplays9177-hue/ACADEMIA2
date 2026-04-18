import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

const highlights = [
  "Multi-tenant com isolamento por academia",
  "Dashboards por papel com design dark premium",
  "Pagamentos, chat em tempo real e IA nativa",
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid opacity-80" />
      <div className="page-shell relative py-12 sm:py-16 lg:py-24">
        <div className="glass-panel neon-ring overflow-hidden rounded-[32px] p-8 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <section className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary-400">
                <Sparkles className="h-4 w-4" />
                SaaS premium para gestão de academias
              </div>

              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                  {APP_NAME} com experiência comercial, visual tech e operação
                  multi-unidade.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                  Plataforma completa para alunos, professores, admins e ultra admins
                  gerenciarem academias independentes com analytics, automação e
                  crescimento escalável.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:-translate-y-0.5 hover:bg-primary-400"
                >
                  Entrar no sistema
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/ultra"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-white/5"
                >
                  Ver visão global
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-4">
              <div className="rounded-[28px] border border-white/10 bg-surface-900 p-6 shadow-card">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted">Academia ativa</p>
                    <h2 className="mt-1 text-2xl font-semibold">FitPrime Downtown</h2>
                  </div>
                  <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "MRR", value: "R$ 128 mil", icon: Zap },
                    { label: "Retenção", value: "94.8%", icon: ShieldCheck },
                    { label: "Alunos ativos", value: "3.420", icon: Sparkles },
                    { label: "Check-ins hoje", value: "812", icon: Building2 },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-surface-800 p-4"
                    >
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-400">
                        <stat.icon className="h-5 w-5" />
                      </div>
                      <p className="text-sm text-muted">{stat.label}</p>
                      <p className="mt-1 text-xl font-semibold">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
