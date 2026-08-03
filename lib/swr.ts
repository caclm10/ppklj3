import * as React from "react";
import { toast } from "sonner";
import useSWRBase, { type Key, type SWRConfiguration } from "swr";

const fetcher = (...args: Parameters<typeof fetch>) =>
    fetch(...args).then((res) => res.json());

function useSWR<Data = unknown, Error = unknown>(
    key: Key,
    fetcher: (url: string) => Promise<Data>,
    options?: SWRConfiguration<Data, Error>
) {
    const result = useSWRBase<Data, Error, Key>(key, fetcher, {
        ...options,
        onError: (error) => {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Terjadi kesalahan.");
            }
        },
    });

    React.useEffect(() => {
        if (
            result.data &&
            typeof result.data === "object" &&
            "success" in result.data &&
            result.data.success === false
        ) {
            toast.error(
                (result.data as { message?: string }).message ||
                    "Terjadi kesalahan."
            );
        }
    }, [result.data]);

    return result;
}

export { fetcher, useSWR };
