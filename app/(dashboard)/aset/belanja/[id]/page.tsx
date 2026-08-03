import Link from "next/link";

import { createProtectedPB } from "@/lib/server/pocketbase";
import { toAssetPurchase } from "@/lib/transformer";
import { DashboardHeader } from "@/components/dashboard-header";
import { PurchaseDetailCard } from "@/components/purchase/purchase-detail-card";
import { AssetPurchaseDataTable } from "@/components/asset-purchase/asset-purchase-data-table";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

interface PurchaseShowPageProps {
    params: Promise<{ id: string }>;
}

async function PurchaseShowPage({ params }: PurchaseShowPageProps) {
    const { id } = await params;

    const pb = await createProtectedPB();

    const records = await pb.collection("t_asset_purchases").getFullList({
        filter: `purchase_id = "${id}"`,
        sort: "-created",
        expand: "purchase_id,asset_id",
    });

    const assetPurchases = records.map(toAssetPurchase);

    return (
        <>
            <DashboardHeader backUrl="/aset/belanja" />

            <PurchaseDetailCard id={id} />

            <div className="flex flex-col gap-6">
                <div></div>
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Daftar Aset</h2>
                </div>
            </div>

            <AssetPurchaseDataTable data={assetPurchases} purchaseId={id} />
        </>
    );
}

export default PurchaseShowPage;
