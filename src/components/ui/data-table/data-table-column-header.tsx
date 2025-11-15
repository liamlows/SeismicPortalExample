import { Column } from "@tanstack/react-table";
import {
  ArrowDownWideNarrow,
  ArrowUpDown,
  ArrowUpWideNarrow,
  Filter,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface DataTableColumnHeaderProps<TData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>;
  title: string;
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={className}>{title}</div>;
  }

  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <Button
        variant="ghost"
        className="p-0 has-[>svg]:px-0"
        onClick={() => {
          const sorted = column.getIsSorted();
          if (sorted === "asc") column.clearSorting();
          else if (sorted === "desc") column.toggleSorting(false, true);
          else column.toggleSorting(true, true);
        }}
      >
        <span>{title}</span>
        {column.getIsSorted() === "asc" ? (
          <ArrowUpWideNarrow className="ml-2 size-4 text-blue-500" />
        ) : column.getIsSorted() === "desc" ? (
          <ArrowDownWideNarrow className="ml-2 size-4 text-blue-500" />
        ) : (
          <ArrowUpDown className="ml-2 size-4" />
        )}
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              column.getFilterValue() ? "text-blue-500" : null,
              "p-0 has-[>svg]:px-0 ml-2"
            )}
          >
            <Filter className="size-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[400px] max-w-xs md:max-w-md"
          style={{ boxShadow: "rgb(1,4,9) 0px 8px 24px" }}
        >
          <div className="mb-2 border-b border-b-primary font-bold">
            Filter By Values:
          </div>
          <div className="mt-2 flex items-center gap-x-2">
            Contains:
            <Input
              type="filter"
              placeholder="Filter..."
              value={(column.getFilterValue() as string) ?? ""}
              onChange={(event) => column.setFilterValue(event.target.value)}
              className="h-8"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                column.setFilterValue(undefined);
              }}
            >
              <X className="size-4" />
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
