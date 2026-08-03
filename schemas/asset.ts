import * as z from "zod";

const assetSchema = z.object({
    name: z
        .string()
        .min(1, "Nama aset wajib diisi")
        .max(100, "Nama aset maksimal 100 karakter"),

    description: z.string().optional().or(z.literal("")),

    endDate: z.string().min(1, "Tanggal berakhir wajib diisi"),
});

type AssetFormValues = z.infer<typeof assetSchema>;

export type { AssetFormValues };
export { assetSchema };
