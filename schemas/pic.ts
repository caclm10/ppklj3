import * as z from "zod";

const picSchema = z.object({
    name: z
        .string()
        .min(1, "Nama wajib diisi")
        .max(100, "Nama maksimal 100 karakter"),

    whatsappNumber: z
        .string()
        .transform((val) => val.replace(/^\+/, "")) // hilangkan "+" di depan
        .pipe(
            z
                .string()
                .min(10, "Nomor minimal 10 digit")
                .max(15, "Nomor maksimal 15 digit")
                .regex(/^62\d+$/, "Nomor harus diawali dengan 62")
        ),

    nip: z.string().optional().or(z.literal("")),

    email: z.email("Format email tidak valid").optional().or(z.literal("")),

    documentNumber: z.string().optional().or(z.literal("")),
});

type PicFormValues = z.infer<typeof picSchema>;

export type { PicFormValues };
export { picSchema };
