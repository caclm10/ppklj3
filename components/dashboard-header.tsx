import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
    title?: string;
    backUrl?: string;
}

function DashboardHeader({ backUrl, title }: DashboardHeaderProps) {
    return (
        <div className="flex flex-col gap-4">
            {backUrl && (
                <div className="">
                    <Button
                        variant="ghost"
                        size="sm"
                        nativeButton={false}
                        render={<Link href={backUrl} />}
                    >
                        <ArrowLeftIcon data-icon="inline-start" />
                        Kembali
                    </Button>
                </div>
            )}

            {title && <h1 className="text-lg font-semibold">{title}</h1>}
        </div>
    );
}

export { DashboardHeader };
