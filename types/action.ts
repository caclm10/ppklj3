type ActionResponse<
    Err extends Record<string, string[] | undefined> = Record<
        string,
        string[] | undefined
    >,
    Data = unknown,
> = {
    success: boolean;
    message?: string;
    errors?: Err;
    data?: Data;
    [key: string]: unknown;
};

export type { ActionResponse };
