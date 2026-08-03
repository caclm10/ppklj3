import { DashboardHeader } from "@/components/dashboard-header";
import { PicEditForm } from "@/components/pic/pic-edit-form";

interface PicEditPageProps {
    params: Promise<{ id: string }>;
}

async function PicEditPage({ params }: PicEditPageProps) {
    const { id } = await params;

    return (
        <>
            <DashboardHeader backUrl={`/master/pic/${id}`} />

            <PicEditForm id={id} />
        </>
    );
}

export default PicEditPage;
