"use server";

import { handleActionError, withAction } from "@/lib/server/action";
import { createProtectedPB } from "@/lib/server/pocketbase";
import { validate } from "@/lib/validation";
import { purchaseSchema } from "@/schemas/purchase";
import type { ActionResponse } from "@/types/action";

const createPurchase = withAction(async function (
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(purchaseSchema, payload);

        const pb = await createProtectedPB();

        const record = await pb.collection("t_purchases").create({
            ...data,
            purchase_type_id: data.purchaseTypeId,
        });

        return {
            success: true,
            data: record.id,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const updatePurchase = withAction(async function (
    id: string,
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(purchaseSchema, payload);

        const pb = await createProtectedPB();

        await pb.collection("t_purchases").update(id, {
            ...data,
            purchase_type_id: data.purchaseTypeId,
        });

        return {
            success: true,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const deletePurchase = withAction(async function (
    id: string
): Promise<ActionResponse> {
    const pb = await createProtectedPB();

    await pb.collection("t_purchases").delete(id);

    return { success: true };
});

export { createPurchase, deletePurchase, updatePurchase };
