"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";

import type { Office } from "@/types/model";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable, DataTableColumnHeader } from "@/components/data-table";
import { useOffices } from "@/hooks/use-office";

const OfficeColumns: ColumnDef<Office>[] = [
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
        accessorKey: "type",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Jenis" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("type") as string;
            return <span className="capitalize">{value}</span>;
        },
        meta: {
            label: "Jenis",
        },
    },
    {
        accessorKey: "code",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Kode" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("code") as string | null;
            return (
                <span className="text-muted-foreground">{value ?? "-"}</span>
            );
        },
        meta: {
            label: "Kode",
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
                        render={<Link href={`/master/kantor/${id}`} />}
                    >
                        Lihat
                        <ArrowRightIcon data-icon="inline-end" />
                    </Button>
                </div>
            );
        },
    },
];

function OfficeDataTable() {
    const { offices, isLoading } = useOffices();

    return (
        <DataTable
            columns={OfficeColumns}
            data={offices || []}
            searchPlaceholder="Cari nama, jenis, kode..."
            isLoading={isLoading}
            createHref="/master/kantor/tambah"
        />
    );
}

export { OfficeDataTable };
