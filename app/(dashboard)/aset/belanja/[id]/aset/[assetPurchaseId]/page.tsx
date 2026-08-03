import { DashboardHeader } from "@/components/dashboard-header";
import { AssetPurchaseDetailCard } from "@/components/asset-purchase/asset-purchase-detail-card";

interface AssetPurchaseShowPageProps {
    params: Promise<{ id: string; assetPurchaseId: string }>;
}

async function AssetPurchaseShowPage({
    params,
}: AssetPurchaseShowPageProps) {
    const { id, assetPurchaseId } = await params;

    return (
        <>
            <DashboardHeader backUrl={`/aset/belanja/${id}`} />

            <AssetPurchaseDetailCard
                id={assetPurchaseId}
                backUrl={`/aset/belanja/${id}`}
            />
        </>
    );
}

export default AssetPurchaseShowPage;
