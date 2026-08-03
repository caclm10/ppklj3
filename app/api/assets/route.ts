import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toAsset } from "@/lib/transformer";

export async function GET() {
    try {
        const pb = await createProtectedPB();

        const records = await pb.collection("t_assets").getFullList({
            sort: "name",
        });

        const assets = records.map(toAsset);

        return json({
            success: true,
            data: {
                assets,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
