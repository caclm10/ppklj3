import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toPurchaseType } from "@/lib/transformer";

export async function GET() {
    try {
        const pb = await createProtectedPB();

        const records = await pb.collection("m_purchase_type").getFullList({
            sort: "name",
        });

        const purchaseTypes = records.map(toPurchaseType);

        return json({
            success: true,
            data: {
                purchaseTypes,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
