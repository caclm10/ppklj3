import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toPic } from "@/lib/transformer";

interface GETParams {
    params: Promise<{ id: string }>;
}

export async function GET(_: Request, { params }: GETParams) {
    const { id } = await params;

    try {
        const pb = await createProtectedPB();

        const record = await pb.collection("m_pics").getOne(id);

        const pic = toPic(record);

        return json({
            success: true,
            data: {
                pic,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
