import { DashboardHeader } from "@/components/dashboard-header";
import { OfficeDetailCard } from "@/components/office/office-detail-card";

interface OfficeShowPageProps {
    params: Promise<{ id: string }>;
}

async function OfficeShowPage({ params }: OfficeShowPageProps) {
    const { id } = await params;
    return (
        <>
            <DashboardHeader backUrl="/master/kantor" />

            <div className="grid gap-4 md:grid-cols-3">
                <div className="col-span-2">
                    <OfficeDetailCard id={id} />
                </div>

                <div>hello</div>
            </div>
        </>
    );
}

export default OfficeShowPage;
