import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toPic } from "@/lib/transformer";

export async function GET() {
    try {
        const pb = await createProtectedPB();

        const records = await pb.collection("m_pics").getFullList({
            sort: "name",
        });

        const pics = records.map(toPic);

        return json({
            success: true,
            data: {
                pics,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
