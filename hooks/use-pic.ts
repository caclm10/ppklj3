import { fetcher, useSWR } from "@/lib/swr";
import type { PIC } from "@/types/model";
import type { RouteResponse } from "@/types/response";

function usePics() {
    const { data, ...swr } = useSWR<RouteResponse<{ pics: PIC[] }>>(
        "/api/pics",
        fetcher
    );

    return {
        pics: data?.data?.pics,
        ...swr,
    };
}

function usePic(id: string) {
    const { data, ...swr } = useSWR<RouteResponse<{ pic: PIC }>>(
        `/api/pics/${id}`,
        fetcher
    );

    return {
        pic: data?.data?.pic,
        ...swr,
    };
}

export { usePics, usePic };
