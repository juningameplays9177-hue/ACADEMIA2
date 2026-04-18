import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { Table, TableWrapper, Td, Th } from "@/components/ui/table";
import { DashboardLineChart } from "@/components/charts/line-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import type { DashboardSectionConfig } from "@/lib/dashboard-data";

type DashboardPageProps = {
  config: DashboardSectionConfig;
  aside?: ReactNode;
};

export function DashboardPage({ config, aside }: DashboardPageProps) {
  const shouldShowChart = config.showChart ?? false;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="FitPrime Experience"
        title={config.title}
        description={config.description}
        actions={
          <>
            <Button>Executar ação principal</Button>
            <Button variant="secondary">Ver detalhes</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {config.stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className={`grid gap-6 ${shouldShowChart ? "xl:grid-cols-[1.4fr_0.6fr]" : ""}`}>
        {shouldShowChart ? (
          <Card>
            <div className="mb-6">
              <p className="text-sm text-muted">{config.chartLabel ?? "Performance"}</p>
              <h2 className="mt-1 text-xl font-semibold text-white">
                {config.chartTitle ?? "Tendência operacional"}
              </h2>
            </div>
            <DashboardLineChart data={config.chart} dataKey="value" xKey="name" />
          </Card>
        ) : null}

        <Card className="space-y-4">
          <div>
            <p className="text-sm text-muted">Highlights</p>
            <h2 className="mt-1 text-xl font-semibold text-white">Foco da área</h2>
          </div>
          <div className="space-y-3">
            {config.highlights.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {aside ? <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">{aside}</div> : null}

      <TableWrapper>
        <Table>
          <thead>
            <tr>
              {config.table.columns.map((column) => (
                <Th key={column}>{column}</Th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {config.table.rows.map((row, index) => (
              <tr key={`${row[0]}-${index}`} className="transition hover:bg-white/5">
                {row.map((value) => (
                  <Td key={value}>{value}</Td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrapper>
    </div>
  );
}
