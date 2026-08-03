import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toOffice } from "@/lib/transformer";

interface GETParams {
    params: Promise<{ id: string }>;
}

export async function GET(_: Request, { params }: GETParams) {
    const { id } = await params;

    try {
        const pb = await createProtectedPB();

        const record = await pb.collection("m_offices").getOne(id);

        const office = toOffice(record);

        return json({
            success: true,
            data: {
                office,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
