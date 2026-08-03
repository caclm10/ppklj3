"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Office } from "@/types/model";
import { officeSchema, type OfficeFormValues } from "@/schemas/office";
import type { ActionResponse } from "@/types/action";
import { createOffice, updateOffice } from "@/actions/office";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type OfficeFormProps = {
    item?: {
        id: string;
        values: Omit<Office, "id">;
    };
};

function OfficeForm({ item }: OfficeFormProps) {
    const router = useRouter();

    const [state, setState] = React.useState<ActionResponse | null>(null);

    const form = useForm<OfficeFormValues>({
        resolver: zodResolver(officeSchema),
        defaultValues: {
            name: item?.values?.name || "",
            type: item?.values?.type || "pusat",
            code: item?.values?.code || "",
        },
    });

    const formId = React.useId();

    async function onSubmit(data: OfficeFormValues) {
        let id = item?.id;

        const result = id
            ? await updateOffice(id, data)
            : await createOffice(data);
        setState(result);

        if (result.success) {
            if (!id) {
                id = result.data as string;
            }

            router.push(`/master/kantor/${id}`);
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
                    <h1>{item?.id ? "Ubah Kantor" : "Tambah Kantor"}</h1>
                </CardTitle>
                <CardDescription>
                    <p>
                        Isi form di bawah untuk{" "}
                        {item?.id ? "mengubah" : "menambahkan"} data kantor.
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
                                        placeholder="Masukkan nama kantor"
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
                            name="type"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Jenis</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger
                                            id={field.name}
                                            className="w-full"
                                            aria-invalid={fieldState.invalid}
                                        >
                                            <SelectValue placeholder="Pilih jenis kantor" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pusat">
                                                Pusat
                                            </SelectItem>
                                            <SelectItem value="vertikal">
                                                Vertikal
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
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
                            name="code"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Kode
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Masukkan kode kantor (opsional)"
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
                          : "Tambah Kantor"}
                </Button>
            </CardFooter>
        </Card>
    );
}

function OfficeFormSkeleton() {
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
                {/* Tipe */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* Kode */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-10" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
            <CardFooter className="justify-end">
                <Skeleton className="h-10 w-32" />
            </CardFooter>
        </Card>
    );
}

export { OfficeForm, OfficeFormSkeleton };
