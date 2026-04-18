import type { ComponentType, SVGProps } from "react";
import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string;
  change?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function StatCard({ label, value, change, icon: Icon }: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
          <Icon className="h-5 w-5" />
        </div>
        {change ? (
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
            <TrendingUp className="h-3.5 w-3.5" />
            {change}
          </div>
        ) : null}
      </div>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </Card>
  );
}
