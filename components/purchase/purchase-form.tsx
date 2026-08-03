"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Purchase } from "@/types/model";
import { purchaseSchema, type PurchaseFormValues } from "@/schemas/purchase";
import type { ActionResponse } from "@/types/action";
import { createPurchase, updatePurchase } from "@/actions/purchase";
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
import { usePurchaseTypes } from "@/hooks/use-purchase-type";

type PurchaseFormProps = {
    item?: {
        id: string;
        values: Omit<Purchase, "id">;
    };
};

function PurchaseForm({ item }: PurchaseFormProps) {
    const router = useRouter();

    const [state, setState] = React.useState<ActionResponse | null>(null);

    const { purchaseTypes, isLoading: isLoadingPurchaseTypes } =
        usePurchaseTypes();

    const form = useForm<PurchaseFormValues>({
        resolver: zodResolver(purchaseSchema),
        defaultValues: {
            purchaseTypeId: item?.values?.purchaseTypeId || "",
            year: item?.values?.year || "",
            note: item?.values?.note || "",
        },
    });

    const formId = React.useId();

    async function onSubmit(data: PurchaseFormValues) {
        let id = item?.id;

        const result = id
            ? await updatePurchase(id, data)
            : await createPurchase(data);
        setState(result);

        if (result.success) {
            if (!id) {
                id = result.data as string;
            }

            router.push(`/aset/belanja/${id}`);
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
                    <h1>{item?.id ? "Ubah Belanja" : "Tambah Belanja"}</h1>
                </CardTitle>
                <CardDescription>
                    <p>
                        Isi form di bawah untuk{" "}
                        {item?.id ? "mengubah" : "menambahkan"} data belanja.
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
                            name="purchaseTypeId"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Tipe Belanja</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <Select
                                        items={purchaseTypes?.map((type) => ({
                                            label: type.name,
                                            value: type.id,
                                        }))}
                                        name={field.name}
                                        value={field.value}
                                        onValueChange={field.onChange}
                                        disabled={isLoadingPurchaseTypes}
                                    >
                                        <SelectTrigger
                                            id={field.name}
                                            className="w-full"
                                            aria-invalid={fieldState.invalid}
                                        >
                                            <SelectValue placeholder="Pilih tipe belanja" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {purchaseTypes?.map((type) => (
                                                <SelectItem
                                                    key={type.id}
                                                    value={type.id}
                                                >
                                                    {type.name}
                                                </SelectItem>
                                            ))}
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
                            name="year"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Tahun</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Contoh: 2025"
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
                            name="note"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Catatan
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        placeholder="Catatan tambahan (opsional)"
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
                          : "Tambah Belanja"}
                </Button>
            </CardFooter>
        </Card>
    );
}

function PurchaseFormSkeleton() {
    return (
        <Card>
            <CardHeader className="gap-2">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-64" />
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Tipe Belanja */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* Tahun */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-10" />
                    <Skeleton className="h-10 w-full" />
                </div>
                {/* Catatan */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-14" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
            <CardFooter className="justify-end">
                <Skeleton className="h-10 w-32" />
            </CardFooter>
        </Card>
    );
}

export { PurchaseForm, PurchaseFormSkeleton };
