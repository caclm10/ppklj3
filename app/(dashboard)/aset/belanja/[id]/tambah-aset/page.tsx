import { notFound } from "next/navigation";

import { createProtectedPB } from "@/lib/server/pocketbase";
import { DashboardHeader } from "@/components/dashboard-header";
import { AssetPurchaseFormModal } from "@/components/asset-purchase/asset-purchase-form-modal";
import { AssetPurchaseFormMaintenance } from "@/components/asset-purchase/asset-purchase-form-maintenance";

interface PurchaseAddAssetPageProps {
    params: Promise<{ id: string }>;
}

const MODAL_CODE = "53";

async function PurchaseAddAssetPage({
    params,
}: PurchaseAddAssetPageProps) {
    const { id } = await params;

    const pb = await createProtectedPB();

    const purchase = await pb
        .collection("t_purchases")
        .getOne(id, { expand: "purchase_type_id" });

    const purchaseTypeCode = purchase.expand?.purchase_type_id?.code as
        | string
        | undefined;

    if (!purchaseTypeCode) {
        notFound();
    }

    const isModal = purchaseTypeCode === MODAL_CODE;

    return (
        <>
            <DashboardHeader backUrl={`/aset/belanja/${id}`} />

            {isModal ? (
                <AssetPurchaseFormModal purchaseId={id} />
            ) : (
                <AssetPurchaseFormMaintenance purchaseId={id} />
            )}
        </>
    );
}

export default PurchaseAddAssetPage;
