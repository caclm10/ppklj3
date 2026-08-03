import { DashboardHeader } from "@/components/dashboard-header";
import { AssetEditForm } from "@/components/asset/asset-edit-form";

interface AssetEditPageProps {
    params: Promise<{ id: string }>;
}

async function AssetEditPage({ params }: AssetEditPageProps) {
    const { id } = await params;

    return (
        <>
            <DashboardHeader backUrl={`/aset/main/${id}`} />

            <AssetEditForm id={id} />
        </>
    );
}

export default AssetEditPage;
