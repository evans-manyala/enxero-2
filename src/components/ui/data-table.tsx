import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pagination } from "./pagination";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { useState } from "react";
import { cn } from "@/lib/utils";

interface DataTableProps<T> {
  data: T[];
  columns: {
    key: keyof T | string;
    header: string;
    cell?: (item: T) => React.ReactNode;
  }[];
  pageSize?: number;
  className?: string;
  searchKey?: keyof T;
}

export function DataTable<T>({
  data,
  columns,
  pageSize = 10,
  className,
  searchKey,
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, _setSearchQuery] = useState("");

  const filteredData = searchKey && searchQuery
    ? data.filter((item) => {
        const value = item[searchKey];
        return value && String(value).toLowerCase().includes(searchQuery.toLowerCase());
      })
    : data;

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = filteredData.slice(startIndex, endIndex);

  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* Desktop Table View */}
      <div className="hidden md:block w-full overflow-auto rounded-md border">
        <div className="min-w-[800px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">#</TableHead>
                {columns.map((column) => (
                  <TableHead key={String(column.key)}>{column.header}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    {startIndex + index + 1}
                  </TableCell>
                  {columns.map((column) => (
                    <TableCell key={String(column.key)}>
                      {column.cell
                        ? column.cell(item)
                        : String(item[column.key as keyof T])}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {currentData.map((item, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold">
                {columns.find(col => col.key === 'name')?.cell?.(item) || 
                 columns.find(col => col.key === 'name')?.header}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {columns.map((column) => {
                if (column.key === 'name' || column.key === 'actions') return null;
                return (
                  <div key={String(column.key)} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">
                      {column.header}:
                    </span>
                    <span className="text-sm">
                      {column.cell
                        ? column.cell(item)
                        : String(item[column.key as keyof T])}
                    </span>
                  </div>
                );
              })}
              {/* Actions at the bottom for mobile */}
              {columns.find(col => col.key === 'actions') && (
                <div className="flex items-center gap-2 pt-2 border-t">
                  {columns.find(col => col.key === 'actions')?.cell?.(item)}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={filteredData.length}
        />
      )}
    </div>
  );
}
