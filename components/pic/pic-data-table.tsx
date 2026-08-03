"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";

import type { PIC } from "@/types/model";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable, DataTableColumnHeader } from "@/components/data-table";
import { usePics } from "@/hooks/use-pic";

const PicColumns: ColumnDef<PIC>[] = [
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
        accessorKey: "whatsappNumber",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Nomor Whatsapp" />
        ),
        meta: {
            label: "Nomor Whatsapp",
        },
    },
    {
        accessorKey: "nip",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="NIP" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("nip") as string | null;
            return (
                <span className="text-muted-foreground">{value ?? "-"}</span>
            );
        },
        meta: {
            label: "NIP",
        },
    },
    {
        accessorKey: "email",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Email" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("email") as string | null;
            return (
                <span className="text-muted-foreground">{value ?? "-"}</span>
            );
        },
    },
    {
        accessorKey: "documentNumber",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Nomor SK" />
        ),
        cell: ({ row }) => {
            const value = row.getValue("documentNumber") as string | null;
            return (
                <span className="text-muted-foreground">{value ?? "-"}</span>
            );
        },
        meta: {
            label: "Nomor SK",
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
                        render={<Link href={`/master/pic/${id}`} />}
                    >
                        Lihat
                        <ArrowRightIcon data-icon="inline-end" />
                    </Button>
                </div>
            );
        },
    },
];

function PicDataTable() {
    const { pics, isLoading } = usePics();

    return (
        <DataTable
            columns={PicColumns}
            data={pics || []}
            searchPlaceholder="Cari nama, WhatsApp, NIP, email..."
            isLoading={isLoading}
            createHref="/master/pic/tambah"
        />
    );
}

export { PicDataTable };
