"use server";

import { handleActionError, withAction } from "@/lib/server/action";
import { createProtectedPB } from "@/lib/server/pocketbase";
import { validate } from "@/lib/validation";
import { assetSchema } from "@/schemas/asset";
import type { ActionResponse } from "@/types/action";

const createAsset = withAction(async function (
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(assetSchema, payload);

        const pb = await createProtectedPB();

        const record = await pb.collection("t_assets").create({
            ...data,
            end_date: data.endDate,
        });

        return {
            success: true,
            data: record.id,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const updateAsset = withAction(async function (
    id: string,
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(assetSchema, payload);

        const pb = await createProtectedPB();

        await pb.collection("t_assets").update(id, {
            ...data,
            end_date: data.endDate,
        });

        return {
            success: true,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const deleteAsset = withAction(async function (
    id: string
): Promise<ActionResponse> {
    const pb = await createProtectedPB();

    await pb.collection("t_assets").delete(id);

    return { success: true };
});

export { createAsset, deleteAsset, updateAsset };
