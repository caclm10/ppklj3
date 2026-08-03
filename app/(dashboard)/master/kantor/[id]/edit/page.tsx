import { DashboardHeader } from "@/components/dashboard-header";
import { OfficeEditForm } from "@/components/office/office-edit-form";

interface OfficeEditPageProps {
    params: Promise<{ id: string }>;
}

async function OfficeEditPage({ params }: OfficeEditPageProps) {
    const { id } = await params;

    return (
        <>
            <DashboardHeader backUrl={`/master/kantor/${id}`} />

            <OfficeEditForm id={id} />
        </>
    );
}

export default OfficeEditPage;
