import { createProtectedPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { toOffice } from "@/lib/transformer";

export async function GET() {
    try {
        const pb = await createProtectedPB();

        const records = await pb.collection("m_offices").getFullList({
            sort: "name",
        });

        const offices = records.map(toOffice);

        return json({
            success: true,
            data: {
                offices,
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
