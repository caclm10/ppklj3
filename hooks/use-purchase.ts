import { fetcher, useSWR } from "@/lib/swr";
import type { Purchase } from "@/types/model";
import type { RouteResponse } from "@/types/response";

function usePurchases() {
    const { data, ...swr } = useSWR<RouteResponse<{ purchases: Purchase[] }>>(
        "/api/purchases",
        fetcher
    );

    return {
        purchases: data?.data?.purchases,
        ...swr,
    };
}

function usePurchase(id: string) {
    const { data, ...swr } = useSWR<RouteResponse<{ purchase: Purchase }>>(
        `/api/purchases/${id}`,
        fetcher
    );

    return {
        purchase: data?.data?.purchase,
        ...swr,
    };
}

export { usePurchase, usePurchases };
