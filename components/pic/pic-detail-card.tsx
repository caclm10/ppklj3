"use client";

import Link from "next/link";
import { PencilIcon, TrashIcon } from "lucide-react";

import { deletePIC } from "@/actions/pic";
import { PicEmpty } from "@/components/pic/pic-empty";
import {
    Detail,
    DetailGroup,
    DetailLabel,
    DetailValue,
} from "@/components/ui-x/detail";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useHandleDelete } from "@/hooks/use-handle-delete";
import { usePic } from "@/hooks/use-pic";

interface PicDetailCardProps {
    id: string;
}

function PicDetailCard({ id }: PicDetailCardProps) {
    const { pic, isLoading } = usePic(id);

    const { handleDelete, isDeleting } = useHandleDelete(deletePIC, {
        title: "Hapus PIC",
        description:
            "Apakah anda yakin ingin menghapus PIC ini? Tindakan ini tidak dapat dibatalkan.",
        loadingMessage: "Menghapus PIC...",
        successMessage: "PIC berhasil dihapus.",
        errorMessage: "Gagal menghapus PIC.",
        redirectTo: "/master/pic",
    });

    if (isLoading) {
        return <PicDetailCardSkeleton />;
    }

    if (!pic) {
        return <PicEmpty />;
    }

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>
                    <h3 className="text-xl">Detail PIC</h3>
                </CardTitle>

                <CardDescription>
                    <p>Informasi detail PIC yang terdaftar pada sistem.</p>
                </CardDescription>

                <CardAction>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            nativeButton={false}
                            render={<Link href={`/master/pic/${id}/edit`} />}
                        >
                            <PencilIcon data-icon="inline-start" />
                            Edit
                        </Button>

                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(id)}
                            disabled={isDeleting}
                        >
                            <TrashIcon />

                            <span className="sr-only">Hapus</span>
                        </Button>
                    </div>
                </CardAction>
            </CardHeader>

            <CardContent>
                <DetailGroup>
                    <Detail>
                        <DetailLabel>Name</DetailLabel>
                        <DetailValue>{pic.name}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Nomor Whatsapp</DetailLabel>
                        <DetailValue>+{pic.whatsappNumber}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>NIP</DetailLabel>
                        <DetailValue>{pic.nip || "-"}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Email address</DetailLabel>
                        <DetailValue>{pic.email || "-"}</DetailValue>
                    </Detail>

                    <Separator />

                    <Detail>
                        <DetailLabel>Nomor SK</DetailLabel>
                        <DetailValue>{pic.documentNumber || "-"}</DetailValue>
                    </Detail>
                </DetailGroup>
            </CardContent>
        </Card>
    );
}

function PicDetailCardSkeleton() {
    return (
        <Card>
            <CardHeader className="gap-2 border-b">
                <CardTitle>
                    <Skeleton className="h-6 w-28" />
                </CardTitle>

                <CardDescription>
                    <Skeleton className="h-4 w-72" />
                </CardDescription>

                <CardAction>
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-9 w-20 rounded-md" />
                        <Skeleton className="h-9 w-9 rounded-md" />
                    </div>
                </CardAction>
            </CardHeader>

            <CardContent>
                <div className="space-y-4">
                    {/* Nama */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-10" />
                        <Skeleton className="h-4 w-40" />
                    </div>

                    <Separator />

                    {/* Nomor WhatsApp */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-4 w-48" />
                    </div>

                    <Separator />

                    {/* NIP */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-8" />
                        <Skeleton className="h-4 w-32" />
                    </div>

                    <Separator />

                    {/* Email */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-56" />
                    </div>

                    <Separator />

                    {/* Nomor SK */}
                    <div className="space-y-1.5">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-36" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export { PicDetailCard };
