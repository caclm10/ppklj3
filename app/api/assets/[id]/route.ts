import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toAsset } from "@/lib/transformer";

interface GETParams {
    params: Promise<{ id: string }>;
}

export async function GET(_: Request, { params }: GETParams) {
    const { id } = await params;

    try {
        const pb = await createProtectedPB();

        const record = await pb.collection("t_assets").getOne(id);

        const asset = toAsset(record);

        return json({
            success: true,
            data: {
                asset,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
