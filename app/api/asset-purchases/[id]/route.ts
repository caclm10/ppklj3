import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toAssetPurchase } from "@/lib/transformer";

interface GETParams {
    params: Promise<{ id: string }>;
}

export async function GET(_: Request, { params }: GETParams) {
    const { id } = await params;

    try {
        const pb = await createProtectedPB();

        const record = await pb
            .collection("t_asset_purchases")
            .getOne(id, {
                expand: "purchase_id,asset_id",
            });

        const assetPurchase = toAssetPurchase(record);

        return json({
            success: true,
            data: {
                assetPurchase,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
