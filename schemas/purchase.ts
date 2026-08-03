import * as z from "zod";

const purchaseSchema = z.object({
    purchaseTypeId: z.string().min(1, "Tipe belanja wajib dipilih"),

    year: z
        .string()
        .min(1, "Tahun wajib diisi")
        .regex(/^\d{4}$/, "Tahun harus 4 digit"),

    note: z.string().optional().or(z.literal("")),
});

type PurchaseFormValues = z.infer<typeof purchaseSchema>;

export type { PurchaseFormValues };
export { purchaseSchema };
