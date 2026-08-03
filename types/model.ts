type OfficeType = "pusat" | "vertikal";

type AssetType = "jaringan" | "lisensi" | "pendukung";

type AllocationType = "pusat" | "vertikal";

interface User {
    id: string;
    name: string;
    username: string;
    email?: string | null;
    avatar?: string | null;
}

interface Office {
    id: string;
    type: OfficeType;
    name: string;
    code?: string | null;
}

interface PIC {
    id: string;
    name: string;
    whatsappNumber: string;
    nip?: string | null;
    email?: string | null;
    documentNumber?: string | null;
    officeId?: string;
}

interface PurchaseType {
    id: string;
    name: string;
    code: string;
}

interface Purchase {
    id: string;
    purchaseTypeId: string;
    purchaseTypeName?: string | null;
    year: string;
    note?: string | null;
}

interface Asset {
    id: string;
    name: string;
    description?: string | null;
    endDate: string;
}

interface AssetPurchase {
    id: string;
    purchaseId: string;
    purchaseName?: string | null;
    assetId: string;
    assetName?: string | null;
    price: number;
    quantity: number;
    startDate: string;
    endDate: string;
    note?: string | null;
}

interface Room {
    id: string;
    name: string;
    floor: string;
}

export type {
    AllocationType,
    Asset,
    AssetPurchase,
    AssetType,
    Office,
    OfficeType,
    PIC,
    Purchase,
    PurchaseType,
    Room,
    User,
};
