import { DashboardHeader } from "@/components/dashboard-header";
import { PicDataTable } from "@/components/pic/pic-data-table";

function PicIndexPage() {
    return (
        <>
            <DashboardHeader title="Daftar PIC" />

            <PicDataTable />
        </>
    );
}

export default PicIndexPage;
