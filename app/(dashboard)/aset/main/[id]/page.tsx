import { DashboardHeader } from "@/components/dashboard-header";
import { AssetDetailCard } from "@/components/asset/asset-detail-card";

interface AssetShowPageProps {
    params: Promise<{ id: string }>;
}

async function AssetShowPage({ params }: AssetShowPageProps) {
    const { id } = await params;

    return (
        <>
            <DashboardHeader backUrl="/aset/main" />

            <AssetDetailCard id={id} />
        </>
    );
}

export default AssetShowPage;
