"use client";

import Link from "next/link";
import { PencilIcon, TrashIcon } from "lucide-react";

import { deleteAsset } from "@/actions/asset";
import { AssetEmpty } from "@/components/asset/asset-empty";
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
import { useAsset } from "@/hooks/use-asset";
import { formatDateId } from "@/lib/utils";


interface AssetDetailCardProps {
    id: string;
}

function AssetDetailCard({ id }: AssetDetailCardProps) {
    const { asset, isLoading } = useAsset(id);

    const { handleDelete, isDeleting } = useHandleDelete(deleteAsset, {
        title: "Hapus Aset",
        description:
            "Apakah anda yakin ingin menghapus aset ini? Tindakan ini tidak dapat dibatalkan.",
        loadingMessage: "Menghapus aset...",
        successMessage: "Aset berhasil dihapus.",
        errorMessage: "Gagal menghapus aset.",
        redirectTo: "/aset/main",
    });

    if (isLoading) {
        return <AssetDetailCardSkeleton />;
    }

    if (!asset) {
        return <AssetEmpty />;
    }

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>
                    <h3 className="text-xl">Detail Aset</h3>
                </CardTitle>

                <CardDescription>
                    <p>Informasi detail aset yang terdaftar pada sistem.</p>
                </CardDescription>

                <CardAction>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            nativeButton={false}
                            render={
                                <Link
                                    href={`/aset/main/${id}/edit`}
                                />
                            }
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
                        <DetailValue>{asset.name}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Deskripsi</DetailLabel>
                        <DetailValue>{asset.description || "-"}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Tanggal Berakhir</DetailLabel>
                        <DetailValue>{formatDateId(asset.endDate)}</DetailValue>
                    </Detail>
                </DetailGroup>
            </CardContent>
        </Card>
    );
}

function AssetDetailCardSkeleton() {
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

                    {/* Deskripsi */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-56" />
                    </div>

                    <Separator />

                    {/* Tanggal Berakhir */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export { AssetDetailCard };
