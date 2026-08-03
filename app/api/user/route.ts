import type { User } from "@/types/model";
import { createPB } from "@/lib/server/pocketbase";
import { handleRouteError, json } from "@/lib/server/route";
import { UNAUTHENTICATED } from "@/lib/messages";
import { toUser } from "@/lib/transformer";

export async function GET() {
    try {
        const pb = await createPB();

        const record = pb.authStore.record;
        if (!record) {
            throw new Error(UNAUTHENTICATED);
        }

        return json<{ user: User }>({
            success: true,
            data: {
                user: toUser(record),
            },
        });
    } catch (error) {
        return handleRouteError(error);
    }
}
