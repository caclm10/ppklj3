import { DashboardHeader } from "@/components/dashboard-header";
import { PicDetailCard } from "@/components/pic/pic-detail-card";

interface PicShowPageProps {
    params: Promise<{ id: string }>;
}

async function PicShowPage({ params }: PicShowPageProps) {
    const { id } = await params;
    return (
        <>
            <DashboardHeader backUrl="/master/pic" />

            <PicDetailCard id={id} />
        </>
    );
}

export default PicShowPage;
