"use client";

import Link from "next/link";
import { PencilIcon, TrashIcon } from "lucide-react";

import { deletePurchase } from "@/actions/purchase";
import { PurchaseEmpty } from "@/components/purchase/purchase-empty";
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
import { usePurchase } from "@/hooks/use-purchase";

interface PurchaseDetailCardProps {
    id: string;
}

function PurchaseDetailCard({ id }: PurchaseDetailCardProps) {
    const { purchase, isLoading } = usePurchase(id);

    const { handleDelete, isDeleting } = useHandleDelete(deletePurchase, {
        title: "Hapus Belanja",
        description:
            "Apakah anda yakin ingin menghapus belanja ini? Tindakan ini tidak dapat dibatalkan.",
        loadingMessage: "Menghapus belanja...",
        successMessage: "Belanja berhasil dihapus.",
        errorMessage: "Gagal menghapus belanja.",
        redirectTo: "/aset/belanja",
    });

    if (isLoading) {
        return <PurchaseDetailCardSkeleton />;
    }

    if (!purchase) {
        return <PurchaseEmpty />;
    }

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>
                    <h3 className="text-xl">Detail Belanja</h3>
                </CardTitle>

                <CardDescription>
                    <p>Informasi detail belanja yang terdaftar pada sistem.</p>
                </CardDescription>

                <CardAction>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            nativeButton={false}
                            render={<Link href={`/aset/belanja/${id}/edit`} />}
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
                        <DetailLabel>Tipe Belanja</DetailLabel>
                        <DetailValue className="capitalize">
                            {purchase.purchaseTypeName || "-"}
                        </DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Tahun</DetailLabel>
                        <DetailValue>{purchase.year}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Catatan</DetailLabel>
                        <DetailValue>{purchase.note || "-"}</DetailValue>
                    </Detail>
                </DetailGroup>
            </CardContent>
        </Card>
    );
}

function PurchaseDetailCardSkeleton() {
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
                    {/* Tipe Belanja */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-32" />
                    </div>

                    <Separator />

                    {/* Tahun */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-10" />
                        <Skeleton className="h-4 w-16" />
                    </div>

                    <Separator />

                    {/* Catatan */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-14" />
                        <Skeleton className="h-4 w-48" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export { PurchaseDetailCard };
