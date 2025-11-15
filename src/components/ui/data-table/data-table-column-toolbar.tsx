import { Table } from "@tanstack/react-table";
import {
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  Filter,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { DataTableViewOptions } from "@/components/ui/data-table/data-table-view-options";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DataTableColumnToolbarProps<TData> {
  table: Table<TData>;
}

export function DataTableColumnToolbar<TData>({
  table,
}: DataTableColumnToolbarProps<TData>) {
  const filters = table.getState().columnFilters;
  const sorting = table.getState().sorting;

  return (
    <div className="flex flex-col-reverse items-center justify-center gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-1 flex-wrap items-center justify-center gap-4 md:justify-start">
        {filters.length > 0 && (
          <div className="flex items-center gap-2 md:items-center">
            {filters.map((filter, i) => (
              <Button
                key={i}
                variant="outline"
                onClick={() =>
                  table.setColumnFilters((prev) =>
                    prev.filter((f) => f.id !== filter.id)
                  )
                }
                className="h-8"
              >
                <Filter className="mr-1 size-3" />
                {`${filter.id}: ${
                  Array.isArray(filter.value)
                    ? filter.value.join(" OR ")
                    : filter.value
                }`}
                <X className="ml-1 size-4" />
              </Button>
            ))}
          </div>
        )}
        {sorting.length > 0 && (
          <div className="flex items-center gap-2 md:items-center">
            {sorting.map((sort, i) => (
              <Tooltip key={i}>
                <TooltipTrigger asChild>
                  <Button
                    key={i}
                    variant="outline"
                    onClick={() =>
                      table.setSorting((prev) =>
                        prev.filter((s) => s.id !== sort.id)
                      )
                    }
                    className="h-8"
                  >
                    {i + 1}
                    {sort.desc ? (
                      <ArrowDownWideNarrow className="mx-2 size-4" />
                    ) : (
                      <ArrowUpWideNarrow className="mx-2 size-4" />
                    )}
                    {sort.id}
                    <X className="ml-2 size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Click to remove sorting
                  <br />
                  {i + 1} - indicates priority
                  {sort.desc ? (
                    <ArrowDownWideNarrow className="mx-2 size-4" />
                  ) : (
                    <ArrowUpWideNarrow className="mx-2 size-4" />
                  )}{" "}
                  - indicates sorting direction
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  );
}
