import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { ShoppingCartIcon } from "lucide-react";

function AssetPurchaseEmpty() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <ShoppingCartIcon />
                </EmptyMedia>
                <EmptyTitle>Tidak Ditemukan</EmptyTitle>
                <EmptyDescription>
                    Data belanja aset tidak ditemukan.
                </EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
}

export { AssetPurchaseEmpty };
