import { DashboardHeader } from "@/components/dashboard-header";
import { AssetDataTable } from "@/components/asset/asset-data-table";

function AssetIndexPage() {
    return (
        <>
            <DashboardHeader title="Daftar Aset" />

            <AssetDataTable />
        </>
    );
}

export default AssetIndexPage;
