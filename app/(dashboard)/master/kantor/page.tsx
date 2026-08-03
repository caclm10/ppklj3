import { DashboardHeader } from "@/components/dashboard-header";
import { OfficeDataTable } from "@/components/office/office-data-table";

function OfficeIndexPage() {
    return (
        <>
            <DashboardHeader title="Daftar Kantor" />

            <OfficeDataTable />
        </>
    );
}

export default OfficeIndexPage;
