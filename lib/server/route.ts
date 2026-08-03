import { NextResponse } from "next/server";

import { getErrorStatus } from "@/lib/http";
import type { RouteResponse } from "@/types/response";

async function handleRouteError(error: unknown) {
    if (error instanceof Error) {
        const status = getErrorStatus(error.message);

        return NextResponse.json(
            {
                success: false,
                status,
                message: error.message,
            },
            {
                status: 500,
            }
        );
    }

    return NextResponse.json(
        {
            success: false,
            status: 500,
            message: "Terjadi kesalahan di internal server.",
        },
        {
            status: 500,
        }
    );
}

async function json<TData = unknown>(
    body: { success: boolean; data: TData },
    status: number = 200,
    headers?: Omit<ResponseInit, "status">
) {
    return NextResponse.json<RouteResponse<TData>>(
        {
            ...body,
            status,
        },
        {
            ...headers,
            status,
        }
    );
}

export { handleRouteError, json };
