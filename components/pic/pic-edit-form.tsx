"use client";

import { PicEmpty } from "@/components/pic/pic-empty";
import { PicForm, PicFormSkeleton } from "@/components/pic/pic-form";
import { usePic } from "@/hooks/use-pic";

function PicEditForm({ id }: { id: string }) {
    const { pic, isLoading } = usePic(id);

    if (isLoading) {
        return <PicFormSkeleton />;
    }

    if (!pic) {
        return <PicEmpty />;
    }

    return (
        <PicForm
            item={{
                id,
                values: {
                    name: pic?.name || "",
                    whatsappNumber: pic?.whatsappNumber || "",
                    email: pic?.email || "",
                    nip: pic?.nip || "",
                    documentNumber: pic?.documentNumber || "",
                },
            }}
        />
    );
}

export { PicEditForm };
