"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";

import type { AssetPurchase } from "@/types/model";
import { formatDateId } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable, DataTableColumnHeader } from "@/components/data-table";

interface AssetPurchaseDataTableProps {
    data: AssetPurchase[];
    isLoading?: boolean;
    purchaseId: string;
}

const AssetPurchaseColumns = (
    purchaseId: string
): ColumnDef<AssetPurchase>[] => [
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
        accessorKey: "assetName",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Aset" />
        ),
        meta: {
            label: "Aset",
        },
    },
    {
        accessorKey: "price",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Harga" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("price") as number;
            return <span>{value.toLocaleString("id-ID")}</span>;
        },
        meta: {
            label: "Harga",
        },
    },
    {
        accessorKey: "quantity",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Kuantitas" />
        ),
        meta: {
            label: "Kuantitas",
        },
    },
    {
        accessorKey: "startDate",
        header: ({ column }) => (
            <DataTableColumnHeader
                column={column}
                title="Awal Lisensi/Garansi"
            />
        ),
        cell: ({ row }) => {
            const value = row.getValue("startDate") as string;
            return <span>{formatDateId(value)}</span>;
        },
        meta: {
            label: "Awal Lisensi/Garansi",
        },
    },
    {
        accessorKey: "endDate",
        header: ({ column }) => (
            <DataTableColumnHeader
                column={column}
                title="Akhir Lisensi/Garansi"
            />
        ),
        cell: ({ row }) => {
            const value = row.getValue("endDate") as string;
            return <span>{formatDateId(value)}</span>;
        },
        meta: {
            label: "Akhir Lisensi/Garansi",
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
                                href={`/aset/belanja/${purchaseId}/aset/${id}`}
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

function AssetPurchaseDataTable({
    data,
    isLoading = false,
    purchaseId,
}: AssetPurchaseDataTableProps) {
    return (
        <DataTable
            columns={AssetPurchaseColumns(purchaseId)}
            data={data}
            searchPlaceholder="Cari aset, harga, tanggal..."
            isLoading={isLoading}
            createHref={`/aset/belanja/${purchaseId}/tambah-aset`}
        />
    );
}

export { AssetPurchaseDataTable };
