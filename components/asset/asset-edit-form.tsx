"use client";

import { AssetEmpty } from "@/components/asset/asset-empty";
import { AssetForm, AssetFormSkeleton } from "@/components/asset/asset-form";
import { useAsset } from "@/hooks/use-asset";

function AssetEditForm({ id }: { id: string }) {
    const { asset, isLoading } = useAsset(id);

    if (isLoading) {
        return <AssetFormSkeleton />;
    }

    if (!asset) {
        return <AssetEmpty />;
    }

    return (
        <AssetForm
            item={{
                id,
                values: {
                    name: asset?.name || "",
                    description: asset?.description || "",
                    endDate: asset?.endDate || "",
                },
            }}
        />
    );
}

export { AssetEditForm };
