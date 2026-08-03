import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toPurchase } from "@/lib/transformer";

export async function GET() {
    try {
        const pb = await createProtectedPB();

        const records = await pb.collection("t_purchases").getFullList({
            sort: "-year",
            expand: "purchase_type_id",
        });

        const purchases = records.map(toPurchase);

        return json({
            success: true,
            data: {
                purchases,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
