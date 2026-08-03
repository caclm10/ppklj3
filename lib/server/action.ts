import { isValidationError } from "@/lib/validation";
import type { ActionResponse } from "@/types/action";

function handleActionError(error: unknown, fnName: string = "action") {
    if (isValidationError(error)) {
        return error.actionResponse();
    }

    if (error instanceof Error) {
        return {
            success: false,
            message: error.message,
        };
    }

    console.log(`Error occured in ${fnName}:`, error);

    return {
        success: false,
        message: "Terjadi kesalahan di internal server.",
    };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function withAction<TArgs extends any[]>(
    fn: (...args: TArgs) => Promise<ActionResponse>
) {
    return async (...args: TArgs): Promise<ActionResponse> => {
        try {
            return await fn(...args);
        } catch (error) {
            return handleActionError(error);
        }
    };
}

export { handleActionError, withAction };
