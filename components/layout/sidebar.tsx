"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, X } from "lucide-react";
import { APP_NAME, type UserRole, roleLabels, sidebarItems } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/hooks/use-sidebar-store";
import type { AppSession } from "@/types/app";

type SidebarProps = {
  role: UserRole;
  session: AppSession;
};

export function Sidebar({ role, session }: SidebarProps) {
  const pathname = usePathname();
  const { isOpen, setOpen } = useSidebarStore();
  const isPaymentBlocked = role === "STUDENT" && session.activeMembershipStatus !== "ACTIVE";
  const items = sidebarItems[role].filter((item) => !(isPaymentBlocked && item.studentRestricted));

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition lg:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(false)}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col border-r border-white/10 bg-[#050816]/95 px-5 py-6 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-primary-400">FitPrime</p>
            <h2 className="mt-2 text-xl font-semibold text-white">{APP_NAME}</h2>
            <p className="mt-1 text-sm text-muted">{roleLabels[role]}</p>
          </div>
          <button
            className="rounded-xl p-2 text-slate-400 transition hover:bg-white/5 hover:text-white lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                  isActive
                    ? "bg-primary text-slate-950 shadow-glow"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
                onClick={() => setOpen(false)}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="rounded-3xl border border-primary/20 bg-primary/10 p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-primary-400">Performance</p>
          {isPaymentBlocked ? (
            <div className="mt-2 flex items-start gap-2 text-sm text-slate-200">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
              <p>Seu acesso está restrito até a regularização da mensalidade.</p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-200">
              Produto preparado para escala, multi-tenant e operação premium.
            </p>
          )}
        </div>
      </aside>
    </>
  );
}
