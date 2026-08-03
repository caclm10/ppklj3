import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toPurchase } from "@/lib/transformer";

interface GETParams {
    params: Promise<{ id: string }>;
}

export async function GET(_: Request, { params }: GETParams) {
    const { id } = await params;

    try {
        const pb = await createProtectedPB();

        const record = await pb.collection("t_purchases").getOne(id, {
            expand: "purchase_type_id",
        });

        const purchase = toPurchase(record);

        return json({
            success: true,
            data: {
                purchase,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
