import { fetcher, useSWR } from "@/lib/swr";
import type { AssetPurchase } from "@/types/model";
import type { RouteResponse } from "@/types/response";

function useAssetPurchases() {
    const { data, ...swr } = useSWR<
        RouteResponse<{ assetPurchases: AssetPurchase[] }>
    >("/api/asset-purchases", fetcher);

    return {
        assetPurchases: data?.data?.assetPurchases,
        ...swr,
    };
}

function useAssetPurchase(id: string) {
    const { data, ...swr } = useSWR<
        RouteResponse<{ assetPurchase: AssetPurchase }>
    >(`/api/asset-purchases/${id}`, fetcher);

    return {
        assetPurchase: data?.data?.assetPurchase,
        ...swr,
    };
}

export { useAssetPurchase, useAssetPurchases };
