type RouteResponse<TData = unknown> = {
    success: boolean;
    status: number;
    data: TData;
};

export type { RouteResponse };
