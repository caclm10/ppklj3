import type { FieldValues, Path, UseFormReturn } from "react-hook-form";

function applyFormErrors<T extends FieldValues>(
    form: UseFormReturn<T>,
    errors: Record<string, string[] | undefined>
) {
    Object.entries(errors).forEach(([key, value]) => {
        form.setError(key as Path<T>, {
            type: "manual",
            message: value?.[0] ?? "",
        });
    });
}

export { applyFormErrors };
