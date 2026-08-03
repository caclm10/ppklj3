import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { GroupIcon } from "lucide-react";

function PicEmpty() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <GroupIcon />
                </EmptyMedia>
                <EmptyTitle>Tidak Ditemukan</EmptyTitle>
                <EmptyDescription>Data PIC tidak ditemukan.</EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
}

export { PicEmpty };
