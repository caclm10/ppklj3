"use client";

import { map } from "nanostores";
import { useStore } from "@nanostores/react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type AlertOptions = {
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: "default" | "destructive";
};

// State dialog (reactive)
const sureDialog = map({
    isOpen: false,
    title: "",
    description: "",
    confirmLabel: "OK",
    cancelLabel: "Batal",
    variant: "default" as "default" | "destructive",
});

// Resolve function (nggak perlu reactive, module-level saja)
let resolveRef: ((value: boolean) => void) | null = null;

function sure(options: AlertOptions): Promise<boolean> {
    return new Promise((resolve) => {
        resolveRef = resolve;
        sureDialog.set({
            ...options,
            description: options.description || "",
            confirmLabel: options.confirmLabel || "OK",
            cancelLabel: options.cancelLabel || "Batal",
            variant: options.variant || "default",
            isOpen: true,
        });
    });
}

function soSure() {
    resolveRef?.(true);
    resolveRef = null;
    sureDialog.setKey("isOpen", false);
}

function notSure() {
    resolveRef?.(false);
    resolveRef = null;
    sureDialog.setKey("isOpen", false);
}

function SureComponent() {
    const dialog = useStore(sureDialog);

    return (
        <AlertDialog
            open={dialog.isOpen}
            onOpenChange={(open) => !open && notSure()}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{dialog.title}</AlertDialogTitle>
                    {dialog.description && (
                        <AlertDialogDescription>
                            {dialog.description}
                        </AlertDialogDescription>
                    )}
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={notSure}>
                        {dialog.cancelLabel}
                    </AlertDialogCancel>
                    <AlertDialogAction
                        onClick={soSure}
                        variant={dialog.variant}
                    >
                        {dialog.confirmLabel}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export { SureComponent, sure, notSure, soSure };
