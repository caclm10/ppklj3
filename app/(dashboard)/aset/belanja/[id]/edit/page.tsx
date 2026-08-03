import { DashboardHeader } from "@/components/dashboard-header";
import { PurchaseEditForm } from "@/components/purchase/purchase-edit-form";

interface PurchaseEditPageProps {
    params: Promise<{ id: string }>;
}

async function PurchaseEditPage({ params }: PurchaseEditPageProps) {
    const { id } = await params;

    return (
        <>
            <DashboardHeader backUrl={`/aset/belanja/${id}`} />

            <PurchaseEditForm id={id} />
        </>
    );
}

export default PurchaseEditPage;
