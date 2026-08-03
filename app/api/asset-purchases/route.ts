import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toAssetPurchase } from "@/lib/transformer";

export async function GET() {
    try {
        const pb = await createProtectedPB();

        const records = await pb.collection("t_asset_purchases").getFullList({
            sort: "-created",
            expand: "purchase_id,asset_id",
        });

        const assetPurchases = records.map(toAssetPurchase);

        return json({
            success: true,
            data: {
                assetPurchases,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
