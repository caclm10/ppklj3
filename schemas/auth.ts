import * as z from "zod";

const loginSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export type { LoginFormValues };
export { loginSchema };
