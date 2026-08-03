import { PicForm } from "@/components/pic/pic-form";
import { DashboardHeader } from "@/components/dashboard-header";

function PicCreatePage() {
    return (
        <>
            <DashboardHeader backUrl="/master/pic" />

            <PicForm />
        </>
    );
}

export default PicCreatePage;
