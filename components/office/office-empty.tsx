import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { BuildingIcon } from "lucide-react";

function OfficeEmpty() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <BuildingIcon />
                </EmptyMedia>
                <EmptyTitle>Tidak Ditemukan</EmptyTitle>
                <EmptyDescription>Data kantor tidak ditemukan.</EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
}

export { OfficeEmpty };
