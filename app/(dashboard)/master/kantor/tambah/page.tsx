import { DashboardHeader } from "@/components/dashboard-header";
import { OfficeForm } from "@/components/office/office-form";

function OfficeCreatePage() {
    return (
        <>
            <DashboardHeader backUrl="/master/kantor" />

            <OfficeForm />
        </>
    );
}

export default OfficeCreatePage;
