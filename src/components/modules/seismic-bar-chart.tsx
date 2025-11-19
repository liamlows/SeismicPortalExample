"use client";

import {
  Tooltip,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  ComposedChart,
  Area,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useFetchRegionCounts } from "@/lib/api/seismic";
import { ChartBar } from "lucide-react";

export default function SeismicBarChart({ className }: { className?: string }) {
  const { regionCounts, regionCountsIsError } = useFetchRegionCounts();

  return (
    <Card className={className}>
      <CardHeader className="flex items-center justify-between gap-4">
        <CardTitle className="flex items-center gap-2">
          <ChartBar className="h-4 w-4" />
          Seismic Activity Region Counts
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Top ten most active regions in the last week
        </CardDescription>
      </CardHeader>

      <CardContent className="flex justify-center items-center h-[400px]">
        {regionCountsIsError ? (
          <div>An error occured while fetching data</div>
        ) : (
          <div className="w-full h-full">
            <ComposedChart
              data={regionCounts.slice(0, 10)}
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              style={{
                width: "100%",
                height: "100%",
                minWidth: "400px",
                minHeight: "400px",
                aspectRatio: 1,
              }}
              responsive
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                interval={0}
                height={60}
              />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" barSize={20} className="fill-indigo-500" />
              <Area
                type="monotone"
                dataKey="value"
                fill="oklch(78.5% 0.115 274.713)"
                fillOpacity={0.2}
                stroke="oklch(54.6% 0.245 262.881)"
              />
            </ComposedChart>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
