import type { AuthRecord, RecordModel } from "pocketbase";

import type {
    Asset,
    AssetPurchase,
    Office,
    PIC,
    Purchase,
    PurchaseType,
    User,
} from "@/types/model";

function toUser(record: AuthRecord): User {
    return {
        id: record?.id || "",
        name: record?.name || "",
        username: record?.username || "",
        email: record?.email || null,
        avatar: record?.avatar || null,
    };
}

function toPic(record: RecordModel): PIC {
    return {
        id: record.id,
        name: record.name,
        whatsappNumber: record.whatsapp_number,
        nip: record.nip,
        email: record.email,
        documentNumber: record.document_number,
        officeId: record.office_id,
    };
}

function toOffice(record: RecordModel): Office {
    return {
        id: record.id,
        name: record.name,
        type: record.type,
        code: record.code,
    };
}

function toPurchaseType(record: RecordModel): PurchaseType {
    return {
        id: record.id,
        name: record.name,
        code: record.code,
    };
}

function toPurchase(record: RecordModel): Purchase {
    return {
        id: record.id,
        purchaseTypeId: record.purchase_type_id,
        purchaseTypeName: record.expand?.purchase_type_id?.name,
        year: record.year,
        note: record.note,
    };
}

function toAsset(record: RecordModel): Asset {
    return {
        id: record.id,
        name: record.name,
        description: record.description,
        endDate: record.end_date,
    };
}

function toAssetPurchase(record: RecordModel): AssetPurchase {
    return {
        id: record.id,
        purchaseId: record.purchase_id,
        purchaseName: record.expand?.purchase_id?.year,
        assetId: record.asset_id,
        assetName: record.expand?.asset_id?.name,
        price: record.price,
        quantity: record.quantity,
        startDate: record.start_date,
        endDate: record.end_date,
        note: record.note,
    };
}

export {
    toAsset,
    toAssetPurchase,
    toOffice,
    toPurchase,
    toPurchaseType,
    toUser,
    toPic,
};
