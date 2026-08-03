"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    assetPurchaseModalSchema,
    type AssetPurchaseModalFormValues,
} from "@/schemas/asset-purchase";
import type { ActionResponse } from "@/types/action";
import { createAssetPurchaseModal } from "@/actions/asset-purchase";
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

type AssetPurchaseFormModalProps = {
    purchaseId: string;
};

function AssetPurchaseFormModal({ purchaseId }: AssetPurchaseFormModalProps) {
    const router = useRouter();

    const [state, setState] = React.useState<ActionResponse | null>(null);

    const form = useForm<AssetPurchaseModalFormValues>({
        resolver: zodResolver(assetPurchaseModalSchema),
        defaultValues: {
            purchaseId,
            name: "",
            description: "",
            price: 0,
            quantity: 1,
            startDate: "",
            endDate: "",
            note: "",
        },
    });

    const startDate = form.watch("startDate");

    React.useEffect(() => {
        if (!startDate) return;

        const date = new Date(startDate);
        date.setFullYear(date.getFullYear() + 1);
        form.setValue("endDate", date.toISOString().split("T")[0]);
    }, [startDate, form]);

    const formId = React.useId();

    async function onSubmit(data: AssetPurchaseModalFormValues) {
        const result = await createAssetPurchaseModal(data);
        setState(result);

        if (result.success) {
            router.push(`/aset/belanja/${purchaseId}`);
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
                    <h1>Tambah Belanja Aset Modal</h1>
                </CardTitle>
                <CardDescription>
                    <p>
                        Isi form di bawah untuk menambahkan aset baru beserta
                        detail pembeliannya.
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
                                        <span>Nama Aset</span>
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
                                        Deskripsi Aset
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
                            name="price"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Harga</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        type="number"
                                        placeholder="Masukkan harga"
                                        aria-invalid={fieldState.invalid}
                                        value={field.value || ""}
                                        onChange={(event) =>
                                            field.onChange(
                                                event.target.valueAsNumber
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
                            name="quantity"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Kuantitas</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        type="number"
                                        placeholder="Masukkan kuantitas"
                                        aria-invalid={fieldState.invalid}
                                        onChange={(event) =>
                                            field.onChange(
                                                event.target.valueAsNumber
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
                            name="startDate"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Awal Lisensi/Garansi</span>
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

                        <Controller
                            control={form.control}
                            name="endDate"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Akhir Lisensi/Garansi</span>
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
                        : "Tambah Belanja Aset"}
                </Button>
            </CardFooter>
        </Card>
    );
}

function AssetPurchaseFormModalSkeleton() {
    return (
        <Card>
            <CardHeader className="gap-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-72" />
            </CardHeader>
            <CardContent className="space-y-6">
                {Array.from({ length: 7 }).map((_, index) => (
                    <div key={index} className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ))}
            </CardContent>
            <CardFooter className="justify-end">
                <Skeleton className="h-10 w-40" />
            </CardFooter>
        </Card>
    );
}

export { AssetPurchaseFormModal, AssetPurchaseFormModalSkeleton };
