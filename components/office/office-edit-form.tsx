"use client";

import { OfficeEmpty } from "@/components/office/office-empty";
import { OfficeForm, OfficeFormSkeleton } from "@/components/office/office-form";
import { useOffice } from "@/hooks/use-office";

function OfficeEditForm({ id }: { id: string }) {
    const { office, isLoading } = useOffice(id);

    if (isLoading) {
        return <OfficeFormSkeleton />;
    }

    if (!office) {
        return <OfficeEmpty />;
    }

    return (
        <OfficeForm
            item={{
                id,
                values: {
                    name: office?.name || "",
                    type: office?.type || "pusat",
                    code: office?.code || "",
                },
            }}
        />
    );
}

export { OfficeEditForm };
