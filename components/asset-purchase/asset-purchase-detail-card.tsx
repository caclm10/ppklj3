"use client";

import { PencilIcon, TrashIcon } from "lucide-react";

import { deleteAssetPurchase } from "@/actions/asset-purchase";
import { AssetPurchaseEmpty } from "@/components/asset-purchase/asset-purchase-empty";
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
import { useAssetPurchase } from "@/hooks/use-asset-purchase";
import { formatDateId } from "@/lib/utils";

interface AssetPurchaseDetailCardProps {
    id: string;
    backUrl: string;
}

function AssetPurchaseDetailCard({
    id,
    backUrl,
}: AssetPurchaseDetailCardProps) {
    const { assetPurchase, isLoading } = useAssetPurchase(id);

    const { handleDelete, isDeleting } = useHandleDelete(deleteAssetPurchase, {
        title: "Hapus Detail Belanja Aset",
        description:
            "Apakah anda yakin ingin menghapus detail belanja aset ini? Tindakan ini tidak dapat dibatalkan.",
        loadingMessage: "Menghapus detail belanja aset...",
        successMessage: "Detail belanja aset berhasil dihapus.",
        errorMessage: "Gagal menghapus detail belanja aset.",
        redirectTo: backUrl,
    });

    if (isLoading) {
        return <AssetPurchaseDetailCardSkeleton />;
    }

    if (!assetPurchase) {
        return <AssetPurchaseEmpty />;
    }

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>
                    <h3 className="text-xl">Detail Belanja Aset</h3>
                </CardTitle>

                <CardDescription>
                    <p>
                        Informasi detail pembelian/perpanjangan aset yang
                        terdaftar pada sistem.
                    </p>
                </CardDescription>

                <CardAction>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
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
                        <DetailLabel>Belanja</DetailLabel>
                        <DetailValue>
                            {assetPurchase.purchaseName || "-"}
                        </DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Aset</DetailLabel>
                        <DetailValue>
                            {assetPurchase.assetName || "-"}
                        </DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Harga</DetailLabel>
                        <DetailValue>
                            {assetPurchase.price.toLocaleString("id-ID")}
                        </DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Kuantitas</DetailLabel>
                        <DetailValue>{assetPurchase.quantity}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Awal Lisensi/Garansi</DetailLabel>
                        <DetailValue>{formatDateId(assetPurchase.startDate)}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Akhir Lisensi/Garansi</DetailLabel>
                        <DetailValue>{formatDateId(assetPurchase.endDate)}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Catatan</DetailLabel>
                        <DetailValue>{assetPurchase.note || "-"}</DetailValue>
                    </Detail>
                </DetailGroup>
            </CardContent>
        </Card>
    );
}

function AssetPurchaseDetailCardSkeleton() {
    return (
        <Card>
            <CardHeader className="gap-2 border-b">
                <CardTitle>
                    <Skeleton className="h-6 w-36" />
                </CardTitle>

                <CardDescription>
                    <Skeleton className="h-4 w-72" />
                </CardDescription>

                <CardAction>
                    <Skeleton className="h-9 w-9 rounded-md" />
                </CardAction>
            </CardHeader>

            <CardContent>
                <div className="space-y-4">
                    {Array.from({ length: 7 }).map((_, index) => (
                        <div key={index} className="space-y-1.5">
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-4 w-40" />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

export { AssetPurchaseDetailCard };
