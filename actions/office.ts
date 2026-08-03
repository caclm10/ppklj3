"use server";

import { handleActionError, withAction } from "@/lib/server/action";
import { createProtectedPB } from "@/lib/server/pocketbase";
import { validate } from "@/lib/validation";
import { officeSchema } from "@/schemas/office";
import type { ActionResponse } from "@/types/action";

const createOffice = withAction(async function (
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(officeSchema, payload);

        const pb = await createProtectedPB();

        const record = await pb.collection("m_offices").create(data);

        return {
            success: true,
            data: record.id,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const updateOffice = withAction(async function (
    id: string,
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(officeSchema, payload);

        const pb = await createProtectedPB();

        await pb.collection("m_offices").update(id, data);

        return {
            success: true,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const deleteOffice = withAction(async function (
    id: string
): Promise<ActionResponse> {
    const pb = await createProtectedPB();

    await pb.collection("m_offices").delete(id);

    return { success: true };
});

export { createOffice, deleteOffice, updateOffice };
