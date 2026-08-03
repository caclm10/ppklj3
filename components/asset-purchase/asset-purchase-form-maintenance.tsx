"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    assetPurchaseSchema,
    type AssetPurchaseFormValues,
} from "@/schemas/asset-purchase";
import type { ActionResponse } from "@/types/action";
import {
    createAssetPurchaseMaintenance,
    updateAssetPurchase,
} from "@/actions/asset-purchase";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useAssets } from "@/hooks/use-asset";

function addOneDay(dateString: string) {
    const date = new Date(dateString);
    date.setDate(date.getDate() + 1);
    return date.toISOString().split("T")[0];
}

type AssetPurchaseFormMaintenanceProps = {
    purchaseId: string;
    item?: {
        id: string;
        values: Omit<AssetPurchaseFormValues, "purchaseId"> & {
            purchaseId: string;
        };
    };
    backUrl?: string;
};

function AssetPurchaseFormMaintenance({
    purchaseId,
    item,
    backUrl,
}: AssetPurchaseFormMaintenanceProps) {
    const router = useRouter();

    const isEditMode = !!item?.id;

    const [state, setState] = React.useState<ActionResponse | null>(null);

    const { assets, isLoading: isLoadingAssets } = useAssets();

    const form = useForm<AssetPurchaseFormValues>({
        resolver: zodResolver(assetPurchaseSchema),
        defaultValues: {
            purchaseId: item?.values?.purchaseId || purchaseId,
            assetId: item?.values?.assetId || "",
            price: item?.values?.price ?? 0,
            quantity: item?.values?.quantity ?? 1,
            startDate: item?.values?.startDate || "",
            endDate: item?.values?.endDate || "",
            note: item?.values?.note || "",
        },
    });

    const selectedAssetId = form.watch("assetId");

    React.useEffect(() => {
        if (isEditMode) return;

        const selectedAsset = assets?.find(
            (asset) => asset.id === selectedAssetId
        );

        if (selectedAsset?.endDate) {
            form.setValue("startDate", addOneDay(selectedAsset.endDate));
        }
    }, [selectedAssetId, assets, form, isEditMode]);

    const startDate = form.watch("startDate");

    React.useEffect(() => {
        if (!startDate) return;

        const date = new Date(startDate);
        date.setFullYear(date.getFullYear() + 1);
        form.setValue("endDate", date.toISOString().split("T")[0]);
    }, [startDate, form]);

    const formId = React.useId();

    async function onSubmit(data: AssetPurchaseFormValues) {
        const result = isEditMode
            ? await updateAssetPurchase(item.id, data)
            : await createAssetPurchaseMaintenance(data);
        setState(result);

        if (result.success) {
            router.push(
                backUrl || `/aset/belanja/${purchaseId}`
            );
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
                    <h1>
                        {isEditMode
                            ? "Ubah Belanja Aset"
                            : "Tambah Belanja Aset Pemeliharaan"}
                    </h1>
                </CardTitle>
                <CardDescription>
                    <p>
                        {isEditMode
                            ? "Ubah detail pembelian atau perpanjangan aset."
                            : "Isi form di bawah untuk menambahkan perpanjangan atau pemeliharaan aset yang sudah ada."}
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
                            name="assetId"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        <span>Aset</span>
                                        <span aria-hidden="true">*</span>
                                    </FieldLabel>
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                        disabled={isLoadingAssets || isEditMode}
                                    >
                                        <SelectTrigger
                                            id={field.name}
                                            className="w-full"
                                            aria-invalid={fieldState.invalid}
                                        >
                                            <SelectValue placeholder="Pilih aset" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {assets?.map((asset) => (
                                                <SelectItem
                                                    key={asset.id}
                                                    value={asset.id}
                                                >
                                                    {asset.name}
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
                        : isEditMode
                          ? "Simpan Perubahan"
                          : "Tambah Pemeliharaan"}
                </Button>
            </CardFooter>
        </Card>
    );
}

function AssetPurchaseFormMaintenanceSkeleton() {
    return (
        <Card>
            <CardHeader className="gap-2">
                <Skeleton className="h-6 w-52" />
                <Skeleton className="h-4 w-72" />
            </CardHeader>
            <CardContent className="space-y-6">
                {Array.from({ length: 6 }).map((_, index) => (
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

export {
    AssetPurchaseFormMaintenance,
    AssetPurchaseFormMaintenanceSkeleton,
};
