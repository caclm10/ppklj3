"use server";

import PocketBase from "pocketbase";

import { handleActionError, withAction } from "@/lib/server/action";
import { createProtectedPB } from "@/lib/server/pocketbase";
import { validate } from "@/lib/validation";
import {
    assetPurchaseModalSchema,
    assetPurchaseSchema,
} from "@/schemas/asset-purchase";
import type { ActionResponse } from "@/types/action";

const MODAL_CODE = "53";
const MAINTENANCE_CODE = "52";

async function getPurchaseTypeIdByCode(pb: PocketBase, code: string) {
    const record = await pb
        .collection("m_purchase_type")
        .getFirstListItem(`code = "${code}"`);

    return record.id;
}

async function syncAssetEndDate(pb: PocketBase, assetId: string) {
    const records = await pb.collection("t_asset_purchases").getFullList({
        filter: `asset_id = "${assetId}"`,
        sort: "-end_date",
    });

    const latestEndDate = records[0]?.end_date as string | undefined;

    if (latestEndDate) {
        await pb.collection("t_assets").update(assetId, {
            end_date: latestEndDate,
        });
    }
}

async function assertPurchaseIsModal(pb: PocketBase, purchaseId: string) {
    const modalPurchaseTypeId = await getPurchaseTypeIdByCode(pb, MODAL_CODE);
    const purchase = await pb.collection("t_purchases").getOne(purchaseId);

    if (purchase.purchase_type_id !== modalPurchaseTypeId) {
        throw new Error("Belanja ini bukan tipe modal.");
    }
}

async function assertAssetHasModalPurchase(pb: PocketBase, assetId: string) {
    const modalPurchaseTypeId = await getPurchaseTypeIdByCode(pb, MODAL_CODE);

    const records = await pb.collection("t_asset_purchases").getFullList({
        filter: `asset_id = "${assetId}" && purchase_id.purchase_type_id = "${modalPurchaseTypeId}"`,
    });

    if (records.length === 0) {
        throw new Error(
            "Aset ini belum pernah dibelanjakan modal. Hanya aset yang sudah dibeli modal yang bisa diperpanjang."
        );
    }
}

const createAssetPurchaseModal = withAction(async function (
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(assetPurchaseModalSchema, payload);

        const pb = await createProtectedPB();

        await assertPurchaseIsModal(pb, data.purchaseId);

        const assetRecord = await pb.collection("t_assets").create({
            name: data.name,
            description: data.description,
            end_date: data.endDate,
        });


        const assetPurchaseRecord = await pb
            .collection("t_asset_purchases")
            .create({
                purchase_id: data.purchaseId,
                asset_id: assetRecord.id,
                price: data.price,
                quantity: data.quantity,
                start_date: data.startDate,
                end_date: data.endDate,
                note: data.note,
            });

        await syncAssetEndDate(pb, assetRecord.id);

        return {
            success: true,
            data: assetPurchaseRecord.id,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const createAssetPurchaseMaintenance = withAction(async function (
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(assetPurchaseSchema, payload);

        const pb = await createProtectedPB();

        await assertAssetHasModalPurchase(pb, data.assetId);

        const assetPurchaseRecord = await pb
            .collection("t_asset_purchases")
            .create({
                purchase_id: data.purchaseId,
                asset_id: data.assetId,
                price: data.price,
                quantity: data.quantity,
                start_date: data.startDate,
                end_date: data.endDate,
                note: data.note,
            });

        await syncAssetEndDate(pb, data.assetId);

        return {
            success: true,
            data: assetPurchaseRecord.id,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const updateAssetPurchase = withAction(async function (
    id: string,
    payload: unknown
): Promise<ActionResponse> {
    try {
        const { data } = validate(assetPurchaseSchema, payload);

        const pb = await createProtectedPB();

        const existing = await pb
            .collection("t_asset_purchases")
            .getOne(id);

        await pb.collection("t_asset_purchases").update(id, {
            purchase_id: data.purchaseId,
            asset_id: data.assetId,
            price: data.price,
            quantity: data.quantity,
            start_date: data.startDate,
            end_date: data.endDate,
            note: data.note,
        });

        await syncAssetEndDate(pb, existing.asset_id as string);
        if (existing.asset_id !== data.assetId) {
            await syncAssetEndDate(pb, data.assetId);
        }

        return {
            success: true,
        };
    } catch (error) {
        return handleActionError(error);
    }
});

const deleteAssetPurchase = withAction(async function (
    id: string
): Promise<ActionResponse> {
    const pb = await createProtectedPB();

    const existing = await pb.collection("t_asset_purchases").getOne(id);
    const assetId = existing.asset_id as string;

    await pb.collection("t_asset_purchases").delete(id);

    await syncAssetEndDate(pb, assetId);

    return { success: true };
});

export {
    createAssetPurchaseMaintenance,
    createAssetPurchaseModal,
    deleteAssetPurchase,
    updateAssetPurchase,
};
