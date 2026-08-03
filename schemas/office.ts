import * as z from "zod";

const officeSchema = z.object({
    name: z
        .string()
        .min(1, "Nama wajib diisi")
        .max(100, "Nama maksimal 100 karakter"),

    type: z.enum(["pusat", "vertikal"], {
        message: "Tipe kantor wajib dipilih",
    }),

    code: z.string().optional().or(z.literal("")),
});

type OfficeFormValues = z.infer<typeof officeSchema>;

export type { OfficeFormValues };
export { officeSchema };
