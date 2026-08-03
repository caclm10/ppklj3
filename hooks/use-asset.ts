import { fetcher, useSWR } from "@/lib/swr";
import type { Asset } from "@/types/model";
import type { RouteResponse } from "@/types/response";

function useAssets() {
    const { data, ...swr } = useSWR<RouteResponse<{ assets: Asset[] }>>(
        "/api/assets",
        fetcher
    );

    return {
        assets: data?.data?.assets,
        ...swr,
    };
}

function useAsset(id: string) {
    const { data, ...swr } = useSWR<RouteResponse<{ asset: Asset }>>(
        `/api/assets/${id}`,
        fetcher
    );

    return {
        asset: data?.data?.asset,
        ...swr,
    };
}

export { useAsset, useAssets };
