import { PurchaseForm } from "@/components/purchase/purchase-form";
import { DashboardHeader } from "@/components/dashboard-header";

function PurchaseCreatePage() {
    return (
        <>
            <DashboardHeader backUrl="/aset/belanja" />

            <PurchaseForm />
        </>
    );
}

export default PurchaseCreatePage;
