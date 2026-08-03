"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";

import type { Purchase } from "@/types/model";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable, DataTableColumnHeader } from "@/components/data-table";
import { usePurchases } from "@/hooks/use-purchase";

const PurchaseColumns: ColumnDef<Purchase>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                indeterminate={table.getIsSomePageRowsSelected()}
                onCheckedChange={(checked) =>
                    table.toggleAllPageRowsSelected(checked)
                }
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(checked) => row.toggleSelected(checked)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "purchaseTypeName",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Tipe Belanja" />
        ),
        meta: {
            label: "Tipe Belanja",
        },
    },
    {
        accessorKey: "year",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Tahun" />
        ),
        meta: {
            label: "Tahun",
        },
    },
    {
        accessorKey: "note",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Catatan" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("note") as string | null;
            return (
                <span className="text-muted-foreground">{value ?? "-"}</span>
            );
        },
        meta: {
            label: "Catatan",
        },
    },
    {
        accessorKey: "action",
        header: () => <span></span>,
        cell: ({ row }) => {
            const id = row.original.id;

            return (
                <div className="flex justify-end">
                    <Button
                        size="xs"
                        variant="outline"
                        nativeButton={false}
                        render={
                            <Link
                                href={`/aset/belanja/${id}`}
                            />
                        }
                    >
                        Lihat
                        <ArrowRightIcon data-icon="inline-end" />
                    </Button>
                </div>
            );
        },
    },
];

function PurchaseDataTable() {
    const { purchases, isLoading } = usePurchases();

    return (
        <DataTable
            columns={PurchaseColumns}
            data={purchases || []}
            searchPlaceholder="Cari tipe, tahun, catatan..."
            isLoading={isLoading}
            createHref="/aset/belanja/tambah"
        />
    );
}

export { PurchaseDataTable };
