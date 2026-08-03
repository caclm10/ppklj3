import { fetcher, useSWR } from "@/lib/swr";
import type { User } from "@/types/model";
import { RouteResponse } from "@/types/response";

function useAuth() {
    const { data, ...swr } = useSWR<RouteResponse<{ user: User }>>(
        "/api/user",
        fetcher
    );

    return {
        user: data?.data?.user,
        ...swr,
    };
}

export { useAuth };
