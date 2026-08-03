import { fetcher, useSWR } from "@/lib/swr";
import type { PurchaseType } from "@/types/model";
import type { RouteResponse } from "@/types/response";

function usePurchaseTypes() {
    const { data, ...swr } = useSWR<
        RouteResponse<{ purchaseTypes: PurchaseType[] }>
    >("/api/purchase-types", fetcher);

    return {
        purchaseTypes: data?.data?.purchaseTypes,
        ...swr,
    };
}

function usePurchaseType(id: string) {
    const { data, ...swr } = useSWR<
        RouteResponse<{ purchaseType: PurchaseType }>
    >(`/api/purchase-types/${id}`, fetcher);

    return {
        purchaseType: data?.data?.purchaseType,
        ...swr,
    };
}

export { usePurchaseType, usePurchaseTypes };
