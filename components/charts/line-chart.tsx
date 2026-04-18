"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type LineChartCardProps = {
  data: Array<Record<string, string | number>>;
  dataKey: string;
  xKey: string;
};

export function DashboardLineChart({ data, dataKey, xKey }: LineChartCardProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis
            dataKey={xKey}
            stroke="#8fa1c7"
            tickLine={false}
            axisLine={false}
            tickMargin={12}
          />
          <YAxis stroke="#8fa1c7" tickLine={false} axisLine={false} tickMargin={12} />
          <Tooltip
            contentStyle={{
              background: "#11182d",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
            }}
          />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke="#28a8ff"
            strokeWidth={3}
            dot={{ fill: "#63c3ff", strokeWidth: 0, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
