"use client";

import { AssetPurchaseEmpty } from "@/components/asset-purchase/asset-purchase-empty";
import {
    AssetPurchaseFormMaintenance,
    AssetPurchaseFormMaintenanceSkeleton,
} from "@/components/asset-purchase/asset-purchase-form-maintenance";
import { useAssetPurchase } from "@/hooks/use-asset-purchase";

function AssetPurchaseEditForm({
    id,
    backUrl,
}: {
    id: string;
    backUrl: string;
}) {
    const { assetPurchase, isLoading } = useAssetPurchase(id);

    if (isLoading) {
        return <AssetPurchaseFormMaintenanceSkeleton />;
    }

    if (!assetPurchase) {
        return <AssetPurchaseEmpty />;
    }

    return (
        <AssetPurchaseFormMaintenance
            purchaseId={assetPurchase.purchaseId}
            item={{
                id,
                values: {
                    purchaseId: assetPurchase.purchaseId,
                    assetId: assetPurchase.assetId,
                    price: assetPurchase.price,
                    quantity: assetPurchase.quantity,
                    startDate: assetPurchase.startDate,
                    endDate: assetPurchase.endDate,
                    note: assetPurchase.note || "",
                },
            }}
            backUrl={backUrl}
        />
    );
}

export { AssetPurchaseEditForm };
