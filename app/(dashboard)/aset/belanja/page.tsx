import { DashboardHeader } from "@/components/dashboard-header";
import { PurchaseDataTable } from "@/components/purchase/purchase-data-table";

function PurchaseIndexPage() {
    return (
        <>
            <DashboardHeader title="Daftar Belanja" />

            <PurchaseDataTable />
        </>
    );
}

export default PurchaseIndexPage;
