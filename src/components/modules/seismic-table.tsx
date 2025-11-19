"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTableSSPagination } from "@/components/ui/data-table/data-table-all-ss-pagination";
import { DataTableColumnHeader } from "@/components/ui/data-table/data-table-column-header";
import { useFetchEvents } from "@/lib/api/seismic";
import { SeismicEvent } from "@/types/api";
import { ColumnDef, PaginationState } from "@tanstack/react-table";
import { Table2 } from "lucide-react";
import { useState } from "react";

const columns: ColumnDef<SeismicEvent>[] = [
  {
    id: "Magnitude",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Magnitude" />
    ),
    cell: ({ row }) => (
      <>
        {row.original.properties?.mag} ({row.original.properties?.magtype})
      </>
    ),
  },
  {
    id: "Region",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Region" />
    ),
    cell: ({ row }) => <>{row.original.properties?.flynn_region}</>,
  },
  {
    id: "Coordinates",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Coordinates" />
    ),
    cell: ({ row }) => (
      <>
        {row.original.properties?.lat}, {row.original.properties?.lon}
      </>
    ),
  },
  {
    id: "Time",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Time" />
    ),
    cell: ({ row }) => (
      <>
        {row.original.properties?.time
          ? new Date(row.original.properties.time).toLocaleString()
          : "N/A"}
      </>
    ),
  },
  {
    id: "Last Updated",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last Updated" />
    ),
    cell: ({ row }) => (
      <>
        {row.original.properties?.time
          ? new Date(row.original.properties.time).toLocaleString()
          : "N/A"}
      </>
    ),
  },
];

export default function SeismicTable({ className }: { className?: string }) {
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const { events, eventsIsError, eventsIsLoading } = useFetchEvents(
    pageSize,
    pageIndex * pageSize + 1
  );

  const pageCount = Math.ceil(events.metadata.totalCount ?? 0 / pageSize);

  return (
    <Card className={className}>
      <CardHeader className="flex items-center justify-between gap-4">
        <CardTitle className="flex items-center gap-2">
          <Table2 className="h-4 w-4" />
          Seismic Data Table
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Datatable with pagination to view data
        </CardDescription>
      </CardHeader>

      <CardContent>
        {eventsIsError ? (
          <div>
            There was an error while loading API data, please try reloading the
            page.
          </div>
        ) : (
          <DataTableSSPagination
            columns={columns}
            data={events?.features ?? []}
            isLoading={eventsIsLoading}
            pageIndex={pageIndex}
            pageSize={pageSize}
            setPagination={setPagination}
            pageCount={pageCount}
          />
        )}
      </CardContent>
    </Card>
  );
}
