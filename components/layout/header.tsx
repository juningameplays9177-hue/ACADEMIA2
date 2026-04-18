"use client";

import { Bell, ChevronDown, LogOut, Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useSidebarStore } from "@/hooks/use-sidebar-store";
import type { AppSession, TenantContext } from "@/types/app";

type HeaderProps = {
  session: AppSession;
  tenant: TenantContext;
};

export function Header({ session, tenant }: HeaderProps) {
  const router = useRouter();
  const { toggle } = useSidebarStore();
  const [isSwitching, setIsSwitching] = useState(false);

  async function handleAcademyChange(tenantId: string) {
    setIsSwitching(true);

    try {
      const response = await fetch("/api/session/select-academy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tenantId }),
      });

      if (response.ok) {
        const selectedAcademy = session.academies.find((academy) => academy.tenantId === tenantId);
        const blockedStudent =
          session.role === "STUDENT" && selectedAcademy?.membershipStatus !== "ACTIVE";

        router.push(blockedStudent ? "/student/payments" : "/dashboard");
        router.refresh();
      }
    } finally {
      setIsSwitching(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
      <div className="flex min-h-[84px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            className="rounded-2xl border border-white/10 p-3 text-slate-300 transition hover:border-primary/40 hover:bg-white/5 lg:hidden"
            onClick={toggle}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-primary-400">Academia ativa</p>
            <div className="mt-1 flex items-center gap-2">
              <h1 className="text-lg font-semibold text-white">{tenant.tenantName}</h1>
              <ChevronDown className="h-4 w-4 text-muted" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition hover:border-primary/40 lg:block"
            value={session.activeTenantId}
            disabled={isSwitching}
            onChange={(event) => void handleAcademyChange(event.target.value)}
          >
            {session.academies.map((academy) => (
              <option
                key={academy.tenantId}
                value={academy.tenantId}
                disabled={academy.status !== "ACTIVE"}
              >
                {academy.name} {academy.status !== "ACTIVE" ? "(indisponível)" : ""}
              </option>
            ))}
          </select>
          <button className="rounded-2xl border border-white/10 p-3 text-slate-300 transition hover:border-primary/40 hover:bg-white/5">
            <Bell className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 sm:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={session.avatarUrl ?? "https://avatars.githubusercontent.com/u/1?v=4"}
              alt={session.name}
              className="h-10 w-10 rounded-full border border-white/10 object-cover"
            />
            <div>
              <p className="text-sm font-semibold text-white">{session.name}</p>
              <p className="text-xs text-muted">{session.email}</p>
            </div>
          </div>
          <Button variant="secondary" className="gap-2" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </div>
    </header>
  );
}
