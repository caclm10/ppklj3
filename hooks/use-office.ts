import { fetcher, useSWR } from "@/lib/swr";
import type { Office } from "@/types/model";
import type { RouteResponse } from "@/types/response";

function useOffices() {
    const { data, ...swr } = useSWR<RouteResponse<{ offices: Office[] }>>(
        "/api/offices",
        fetcher
    );

    return {
        offices: data?.data?.offices,
        ...swr,
    };
}

function useOffice(id: string) {
    const { data, ...swr } = useSWR<RouteResponse<{ office: Office }>>(
        `/api/offices/${id}`,
        fetcher
    );

    return {
        office: data?.data?.office,
        ...swr,
    };
}

export { useOffice, useOffices };
