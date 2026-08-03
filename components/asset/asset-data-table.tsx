"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";

import type { Asset } from "@/types/model";
import { formatDateId } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable, DataTableColumnHeader } from "@/components/data-table";
import { useAssets } from "@/hooks/use-asset";

const AssetColumns: ColumnDef<Asset>[] = [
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
        accessorKey: "name",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Nama" />
        ),
        meta: {
            label: "Nama",
        },
    },
    {
        accessorKey: "description",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Deskripsi" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("description") as string | null;
            return (
                <span className="text-muted-foreground">{value || "-"}</span>
            );
        },
        meta: {
            label: "Deskripsi",
        },
    },
    {
        accessorKey: "endDate",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Tanggal Berakhir" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("endDate") as string | null;
            return (
                <span className="text-muted-foreground">
                    {value ? formatDateId(value) : "-"}
                </span>
            );
        },
        meta: {
            label: "Tanggal Berakhir",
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
                        render={<Link href={`/aset/main/${id}`} />}
                    >
                        Lihat
                        <ArrowRightIcon data-icon="inline-end" />
                    </Button>
                </div>
            );
        },
    },
];

function AssetDataTable() {
    const { assets, isLoading } = useAssets();

    return (
        <DataTable
            columns={AssetColumns}
            data={assets || []}
            searchPlaceholder="Cari nama, deskripsi..."
            isLoading={isLoading}
        />
    );
}

export { AssetDataTable };
