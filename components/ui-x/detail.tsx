import { cn } from "@/lib/utils";

function DetailGroup({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            className={cn("flex flex-col gap-5", className)}
            data-slot="detail-group"
            {...props}
        />
    );
}

function Detail({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            className={cn("flex flex-col gap-1.5", className)}
            data-slot="detail"
            {...props}
        />
    );
}

function DetailLabel({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            className={cn(
                "text-sm leading-none text-muted-foreground",
                className
            )}
            data-slot="detail-label"
            {...props}
        />
    );
}

function DetailValue({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            className={cn("text-base font-medium", className)}
            data-slot="detail-value"
            {...props}
        />
    );
}

export { DetailGroup, Detail, DetailLabel, DetailValue };
