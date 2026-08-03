import * as z from "zod";

const assetPurchaseSchema = z.object({
    purchaseId: z.string().min(1, "Belanja wajib dipilih"),

    assetId: z.string().min(1, "Aset wajib dipilih"),

    price: z
        .number({ error: "Harga wajib diisi" })
        .min(0, "Harga tidak boleh negatif"),

    quantity: z
        .number({ error: "Kuantitas wajib diisi" })
        .min(1, "Kuantitas minimal 1"),

    startDate: z.string().min(1, "Tanggal mulai wajib diisi"),

    endDate: z.string().min(1, "Tanggal berakhir wajib diisi"),

    note: z.string().optional().or(z.literal("")),
});

const assetPurchaseModalSchema = z.object({
    purchaseId: z.string().min(1, "Belanja wajib dipilih"),

    name: z
        .string()
        .min(1, "Nama aset wajib diisi")
        .max(100, "Nama aset maksimal 100 karakter"),

    description: z.string().optional().or(z.literal("")),

    price: z
        .number({ error: "Harga wajib diisi" })
        .min(0, "Harga tidak boleh negatif"),

    quantity: z
        .number({ error: "Kuantitas wajib diisi" })
        .min(1, "Kuantitas minimal 1"),

    startDate: z.string().min(1, "Tanggal mulai wajib diisi"),

    endDate: z.string().min(1, "Tanggal berakhir wajib diisi"),

    note: z.string().optional().or(z.literal("")),
});

type AssetPurchaseFormValues = z.infer<typeof assetPurchaseSchema>;
type AssetPurchaseModalFormValues = z.infer<typeof assetPurchaseModalSchema>;

export type { AssetPurchaseFormValues, AssetPurchaseModalFormValues };
export { assetPurchaseModalSchema, assetPurchaseSchema };
