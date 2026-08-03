"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Asset } from "@/types/model";
import { assetSchema, type AssetFormValues } from "@/schemas/asset";
import type { ActionResponse } from "@/types/action";
import { createAsset, updateAsset } from "@/actions/asset";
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
import { DatePicker } from "@/components/ui/date-picker";

type AssetFormProps = {
    item?: {
        id: string;
        values: Omit<Asset, "id">;
    };
};

function AssetForm({ item }: AssetFormProps) {
    const router = useRouter();

    const [state, setState] = React.useState<ActionResponse | null>(null);

    const form = useForm<AssetFormValues>({
        resolver: zodResolver(assetSchema),
        defaultValues: {
            name: item?.values?.name || "",
            description: item?.values?.description || "",
            endDate: item?.values?.endDate || "",
        },
    });

    const formId = React.useId();

    async function onSubmit(data: AssetFormValues) {
        let id = item?.id;

        const result = id ? await updateAsset(id, data) : await createAsset(data);
        setState(result);

        if (result.success) {
            if (!id) {
                id = result.data as string;
            }

            router.push(`/aset/main/${id}`);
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
                    <h1>{item?.id ? "Ubah Aset" : "Tambah Aset"}</h1>
                </CardTitle>
                <CardDescription>
                    <p>
                        Isi form di bawah untuk{" "}
                        {item?.id ? "mengubah" : "menambahkan"} data aset.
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
                                        placeholder="Masukkan nama aset"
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
                            name="description"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Deskripsi
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Deskripsi aset (opsional)"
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
                            name="endDate"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Tanggal Berakhir</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <DatePicker
                                        value={field.value}
                                        onChange={field.onChange}
                                        id={field.name}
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
                          : "Tambah Aset"}
                </Button>
            </CardFooter>
        </Card>
    );
}

function AssetFormSkeleton() {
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
                {/* Deskripsi */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* Tanggal Berakhir */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
            <CardFooter className="justify-end">
                <Skeleton className="h-10 w-32" />
            </CardFooter>
        </Card>
    );
}

export { AssetForm, AssetFormSkeleton };
