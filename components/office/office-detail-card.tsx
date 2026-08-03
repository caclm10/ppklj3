"use client";

import Link from "next/link";
import { PencilIcon, TrashIcon } from "lucide-react";

import { deleteOffice } from "@/actions/office";
import { OfficeEmpty } from "@/components/office/office-empty";
import {
    Detail,
    DetailGroup,
    DetailLabel,
    DetailValue,
} from "@/components/ui-x/detail";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useHandleDelete } from "@/hooks/use-handle-delete";
import { useOffice } from "@/hooks/use-office";

interface OfficeDetailCardProps {
    id: string;
}

function OfficeDetailCard({ id }: OfficeDetailCardProps) {
    const { office, isLoading } = useOffice(id);

    const { handleDelete, isDeleting } = useHandleDelete(deleteOffice, {
        title: "Hapus Kantor",
        description:
            "Apakah anda yakin ingin menghapus kantor ini? Tindakan ini tidak dapat dibatalkan.",
        loadingMessage: "Menghapus kantor...",
        successMessage: "Kantor berhasil dihapus.",
        errorMessage: "Gagal menghapus kantor.",
        redirectTo: "/master/kantor",
    });

    if (isLoading) {
        return <OfficeDetailCardSkeleton />;
    }

    if (!office) {
        return <OfficeEmpty />;
    }

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>
                    <h3 className="text-xl">Detail Kantor</h3>
                </CardTitle>

                <CardDescription>
                    <p>Informasi detail kantor yang terdaftar pada sistem.</p>
                </CardDescription>

                <CardAction>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            nativeButton={false}
                            render={<Link href={`/master/kantor/${id}/edit`} />}
                        >
                            <PencilIcon data-icon="inline-start" />
                            Edit
                        </Button>

                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(id)}
                            disabled={isDeleting}
                        >
                            <TrashIcon />

                            <span className="sr-only">Hapus</span>
                        </Button>
                    </div>
                </CardAction>
            </CardHeader>

            <CardContent>
                <DetailGroup>
                    <Detail>
                        <DetailLabel>Nama</DetailLabel>
                        <DetailValue>{office.name}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Jenis</DetailLabel>
                        <DetailValue className="capitalize">
                            Kantor {office.type}
                        </DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Kode</DetailLabel>
                        <DetailValue>{office.code || "-"}</DetailValue>
                    </Detail>
                </DetailGroup>
            </CardContent>
        </Card>
    );
}

function OfficeDetailCardSkeleton() {
    return (
        <Card>
            <CardHeader className="gap-2 border-b">
                <CardTitle>
                    <Skeleton className="h-6 w-28" />
                </CardTitle>

                <CardDescription>
                    <Skeleton className="h-4 w-72" />
                </CardDescription>

                <CardAction>
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-9 w-20 rounded-md" />
                        <Skeleton className="h-9 w-9 rounded-md" />
                    </div>
                </CardAction>
            </CardHeader>

            <CardContent>
                <div className="space-y-4">
                    {/* Nama */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-10" />
                        <Skeleton className="h-4 w-40" />
                    </div>

                    <Separator />

                    {/* Tipe */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-12" />
                        <Skeleton className="h-4 w-24" />
                    </div>

                    <Separator />

                    {/* Kode */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-10" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export { OfficeDetailCard };
