"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSeismicFeed } from "@/hooks/use-seismic-stream";
import { Activity, CircleAlert, Clock, Map, Wifi } from "lucide-react";
import dynamic from "next/dynamic";

const SeismicMap = dynamic(() => import("@/components/modules/seismic-map"), {
  ssr: false,
});

export default function SeismicRealtime({ className }: { className?: string }) {
  const { events, connected } = useSeismicFeed();

  const latest = events.length ? events[0] : null;

  return (
    <Card className={className}>
      <CardHeader className="flex items-center justify-between gap-4">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Seismic Live Feed
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Near realtime earthquake events from SeismicPortal
          </CardDescription>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Wifi
              className={`h-4 w-4 ${
                connected ? "text-green-500" : "text-red-400"
              }`}
            />
            <span className="font-medium">
              {connected ? "online" : "offline"}
            </span>
          </div>
          <Button size="sm" onClick={() => window.location.reload()}>
            Refresh
          </Button>
        </div>
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-4 lg:grid-cols-6">
        <div className="col-span-1 md:col-span-2">
          <div className="flex flex-col gap-2 h-full">
            <div className="rounded-md border p-3">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold flex items-center gap-2">
                    <CircleAlert className="size-4" /> Latest Event
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {latest?.data.properties?.lastupdate
                      ? new Date(
                          latest.data.properties?.lastupdate
                        ).toLocaleTimeString()
                      : "No events yet"}
                  </p>
                </div>
                <div>
                  <span className="text-lg font-bold">
                    {latest?.data.properties?.mag ?? "—"} mag
                  </span>{" "}
                  <span className="text-xs text-muted-foreground">
                    ({latest?.data.properties?.magtype})
                  </span>
                </div>
              </div>
              <div className="mt-3 text-sm text-muted-foreground">
                <div className="truncate">
                  Loc:{" "}
                  {latest?.data.properties?.flynn_region ?? "Unknown location"}
                </div>
                <div className="truncate">
                  Type: {latest?.action.toUpperCase() ?? "Unknown type"}
                </div>
                <div className="truncate">
                  Coordinates: {latest?.data.properties?.lat ?? "-"},{" "}
                  {latest?.data.properties?.lon ?? "-"}
                </div>
                <div>
                  Date:{" "}
                  {latest?.data.properties?.time
                    ? new Date(latest.data.properties?.time).toLocaleString()
                    : "N/A"}
                </div>
                <div className="mt-2">
                  ID: {latest?.data.properties?.unid ?? "—"}
                </div>
              </div>
            </div>

            <div className="mt-2 rounded-md border p-3 grow">
              <h3 className="mb-2 font-semibold">Raw preview</h3>
              <pre className="max-h-36 overflow-auto text-xs">
                {JSON.stringify(latest ?? {}, null, 2)}
              </pre>
            </div>
          </div>
        </div>
        <div className="col-span-1 md:col-span-2">
          <div className="rounded-md border p-3 h-full flex flex-col">
            <h4 className="mb-2 font-semibold flex items-center gap-2">
              <Map className="h-4 w-4" />
              Map Location
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2 overflow-auto h-[350px]">
              {latest?.data.properties?.lat && latest?.data.properties?.lon ? (
                <SeismicMap
                  lat={latest?.data.properties?.lat}
                  lng={latest?.data.properties?.lon}
                  zoom={4}
                />
              ) : (
                <div className="text-center">Waiting for data...</div>
              )}
            </div>
          </div>
        </div>
        <div className="col-span-1 md:col-span-2">
          <div className="rounded-md border p-3 h-full flex flex-col">
            <h4 className="mb-2 font-semibold flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Recent Events
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2 overflow-auto h-[350px]">
              {events.map((ev, idx) => (
                <div key={idx} className="rounded border p-2 text-xs">
                  <div className="flex items-baseline justify-between">
                    <div className="font-medium">
                      {ev.data.properties?.mag ?? "—"}
                      {" mag ("}
                      {ev.data.properties?.magtype.toUpperCase()}
                      {")"}
                    </div>
                    <div className="text-muted-foreground">
                      {ev.data.properties?.lastupdate
                        ? new Date(
                            ev.data.properties?.lastupdate
                          ).toLocaleTimeString()
                        : "N/A"}
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="truncate text-muted-foreground">
                      {String(ev.data.properties?.flynn_region)}
                    </div>
                    <div className="truncate text-muted-foreground">
                      {String(ev.action)}
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="truncate text-muted-foreground">
                      Coordinates: {latest?.data.properties?.lat ?? "-"},{" "}
                      {latest?.data.properties?.lon ?? "-"}
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="truncate text-muted-foreground">
                      Date:{" "}
                      {ev.data.properties?.time
                        ? new Date(ev.data.properties?.time).toLocaleString()
                        : "N/A"}
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="truncate text-muted-foreground">
                      ID: {String(ev.data.properties?.unid)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
