"use server";

import { handleActionError, withAction } from "@/lib/server/action";
import { createProtectedPB } from "@/lib/server/pocketbase";
import { validate } from "@/lib/validation";
import { picSchema } from "@/schemas/pic";
import type { ActionResponse } from "@/types/action";

const createPIC = withAction(async function (
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(picSchema, payload);

        const pb = await createProtectedPB();

        const record = await pb.collection("m_pics").create({
            ...data,
            whatsapp_number: data.whatsappNumber,
            document_number: data.documentNumber,
        });

        return {
            success: true,
            data: record.id,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const updatePIC = withAction(async function (
    id: string,
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(picSchema, payload);

        const pb = await createProtectedPB();

        await pb.collection("m_pics").update(id, {
            ...data,
            whatsapp_number: data.whatsappNumber,
            document_number: data.documentNumber,
        });

        return {
            success: true,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const deletePIC = withAction(async function (
    id: string
): Promise<ActionResponse> {
    const pb = await createProtectedPB();

    await pb.collection("m_pics").delete(id);

    return { success: true };
});

export { createPIC, updatePIC, deletePIC };
