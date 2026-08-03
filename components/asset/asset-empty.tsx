import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { BoxIcon } from "lucide-react";

function AssetEmpty() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <BoxIcon />
                </EmptyMedia>
                <EmptyTitle>Tidak Ditemukan</EmptyTitle>
                <EmptyDescription>Data aset tidak ditemukan.</EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
}

export { AssetEmpty };
