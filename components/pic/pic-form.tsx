"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PhoneInput from "react-phone-number-input/input";
import { useDebouncedCallback } from "@mantine/hooks";

import type { PIC } from "@/types/model";
import { PicFormValues, picSchema } from "@/schemas/pic";
import type { ActionResponse } from "@/types/action";
import { createPIC, updatePIC } from "@/actions/pic";
import { applyFormErrors } from "@/lib/form";
import { ActionErrorAlert } from "@/components/action-error-alert";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

type PicFormProps = {
    item?: {
        id: string;
        values: Omit<PIC, "id" | "officeId">;
    };
};

function PicForm({ item }: PicFormProps) {
    const router = useRouter();

    const [state, setState] = React.useState<ActionResponse | null>(null);

    const form = useForm<PicFormValues>({
        resolver: zodResolver(picSchema),
        defaultValues: {
            name: item?.values?.name || "",
            whatsappNumber: item?.values?.whatsappNumber
                ? `+${item.values.whatsappNumber}`
                : "",
            nip: item?.values?.nip || "",
            email: item?.values?.email || "",
            documentNumber: item?.values?.documentNumber || "",
        },
    });

    const formId = React.useId();

    const debouncedHandleChange = useDebouncedCallback(
        (value: string, onChange: (value: string) => void) => {
            onChange(value);
        },
        5
    );

    async function onSubmit(data: PicFormValues) {
        let id = item?.id;

        const result = id ? await updatePIC(id, data) : await createPIC(data);
        setState(result);

        if (result.success) {
            if (!id) {
                id = result.data as string;
            }

            router.push(`/master/pic/${id}`);
        } else {
            if (result.errors) {
                applyFormErrors(form, result.errors);
            }
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <h1>{item?.id ? "Ubah PIC" : "Tambah PIC"}</h1>
                </CardTitle>
                <CardDescription>
                    <p>
                        Isi form di bawah untuk{" "}
                        {item?.id ? "mengubah" : "menambahkan"} data PIC.
                    </p>
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form id={formId} onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        {!state?.success && !!state?.message && (
                            <Field>
                                <ActionErrorAlert
                                    description={state?.message}
                                />
                            </Field>
                        )}

                        <Controller
                            control={form.control}
                            name="name"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Nama</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Masukkan nama lengkap"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            control={form.control}
                            name="whatsappNumber"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Nomor WhatsApp</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>

                                    <PhoneInput
                                        inputComponent={Input}
                                        {...field}
                                        id={field.name}
                                        placeholder="Masukkan nomor WhatsApp"
                                        aria-invalid={fieldState.invalid}
                                        country="ID"
                                        international
                                        withCountryCallingCode
                                        onChange={(value) =>
                                            debouncedHandleChange(
                                                value || "",
                                                field.onChange
                                            )
                                        }
                                    />

                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            control={form.control}
                            name="nip"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        NIP
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Masukkan NIP (opsional)"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            control={form.control}
                            name="email"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Email
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        type="email"
                                        placeholder="email@contoh.go.id"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            control={form.control}
                            name="documentNumber"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Nomor Dokumen
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Masukkan nomor dokumen (opsional)"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>

            <CardFooter className="justify-end">
                <Button
                    type="submit"
                    form={formId}
                    disabled={form.formState.isSubmitting}
                >
                    {form.formState.isSubmitting
                        ? "Menyimpan..."
                        : item?.id
                          ? "Simpan Perubahan"
                          : "Tambah PIC"}
                </Button>
            </CardFooter>
        </Card>
    );
}

function PicFormSkeleton() {
    return (
        <Card>
            <CardHeader className="gap-2">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-64" />
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Nama */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* WhatsApp */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* NIP */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-8" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* Email */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* Nomor SK */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
            <CardFooter className="justify-end">
                <Skeleton className="h-10 w-32" />
            </CardFooter>
        </Card>
    );
}

export { PicForm, PicFormSkeleton };
