import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { ReceiptIcon } from "lucide-react";

function PurchaseEmpty() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <ReceiptIcon />
                </EmptyMedia>
                <EmptyTitle>Tidak Ditemukan</EmptyTitle>
                <EmptyDescription>Data belanja tidak ditemukan.</EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
}

export { PurchaseEmpty };
