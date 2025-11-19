"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  PieLabelRenderProps,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useFetchMagCounts } from "@/lib/api/seismic";
import { ChartPie } from "lucide-react";

const COLORS = [
  "#ef4444", // red-500
  "#f97316", // orange-500
  "#facc15", // yellow-400
  "#4ade80", // green-400
  "#60a5fa", // blue-400
  "#a78bfa", // purple-400
];

export default function SeismicPieChart({ className }: { className?: string }) {
  const { magnitudes, magnitudesIsError } = useFetchMagCounts();

  const renderLabel = ({
    cx = 0,
    cy = 0,
    midAngle = 0,
    outerRadius = 0,
    index = 0,
  }: PieLabelRenderProps) => {
    if (!magnitudes[index]) return null; // safeguard for async

    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 20;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    const value = magnitudes[index].value;

    return (
      <text
        x={x}
        y={y}
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="text-xs fill-primary"
      >
        {value}
      </text>
    );
  };

  return (
    <Card className={className}>
      <CardHeader className="flex items-center justify-between gap-4">
        <CardTitle className="flex items-center gap-2">
          <ChartPie className="h-4 w-4" />
          Seismic Magnitudes Pie Chart
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Pie chart with historical distributions of magnitudes
        </CardDescription>
      </CardHeader>

      <CardContent className="flex justify-center items-center h-[400px]">
        {magnitudesIsError ? (
          <div>An error occured while fetching data</div>
        ) : (
          <div className="w-full h-full">
            <PieChart
              style={{
                width: "100%",
                height: "100%",
                minWidth: "400px",
                minHeight: "400px",
                aspectRatio: 1,
              }}
              responsive
            >
              <Pie
                data={magnitudes}
                cx="50%"
                cy="50%"
                innerRadius={90}
                outerRadius={140}
                dataKey="value"
                paddingAngle={2}
                labelLine={true}
                label={renderLabel}
              >
                {magnitudes.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
