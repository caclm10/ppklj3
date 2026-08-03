// hooks/use-delete-action.ts
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { ActionResponse } from "@/types/action";
import { sure } from "@/components/ui-x/sure";

type UseDeleteActionOptions = {
    /** Judul dialog konfirmasi */
    title: string;
    /** Deskripsi dialog konfirmasi */
    description: string;
    /** Pesan loading toast */
    loadingMessage?: string;
    /** Pesan sukses toast */
    successMessage?: string;
    /** Pesan error toast */
    errorMessage?: string;
    /** Path redirect setelah sukses delete */
    redirectTo?: string;
};

type UseDeleteActionReturn = {
    /** Fungsi untuk trigger delete dengan konfirmasi */
    handleDelete: (id: string) => Promise<void>;
    /** Status apakah sedang proses delete */
    isDeleting: boolean;
};

function useHandleDelete(
    deleteFn: (id: string) => Promise<ActionResponse>,
    options: UseDeleteActionOptions
): UseDeleteActionReturn {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = useCallback(
        async (id: string) => {
            const {
                title,
                description,
                loadingMessage = "Menghapus data...",
                successMessage = "Data berhasil dihapus.",
                errorMessage = "Gagal menghapus data.",
                redirectTo,
            } = options;

            const isSure = await sure({
                title,
                description,
                confirmLabel: "Hapus",
                variant: "destructive",
            });

            if (!isSure) return;

            setIsDeleting(true);
            const loadingToast = toast.loading(loadingMessage);

            const result = await deleteFn(id);

            toast.dismiss(loadingToast);

            if (result.success) {
                toast.success(result.message || successMessage);

                if (redirectTo) {
                    router.push(redirectTo);
                }
            } else {
                toast.error(result.message || errorMessage);
            }

            setIsDeleting(false);
        },
        [deleteFn, options, router]
    );

    return { handleDelete, isDeleting };
}

export { useHandleDelete };
