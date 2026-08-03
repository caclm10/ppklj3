"use client";

import { PurchaseEmpty } from "@/components/purchase/purchase-empty";
import {
    PurchaseForm,
    PurchaseFormSkeleton,
} from "@/components/purchase/purchase-form";
import { usePurchase } from "@/hooks/use-purchase";

function PurchaseEditForm({ id }: { id: string }) {
    const { purchase, isLoading } = usePurchase(id);

    if (isLoading) {
        return <PurchaseFormSkeleton />;
    }

    if (!purchase) {
        return <PurchaseEmpty />;
    }

    return (
        <PurchaseForm
            item={{
                id,
                values: {
                    purchaseTypeId: purchase?.purchaseTypeId || "",
                    year: purchase?.year || "",
                    note: purchase?.note || "",
                },
            }}
        />
    );
}

export { PurchaseEditForm };
