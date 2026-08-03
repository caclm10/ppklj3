type FormErrors<T> = {
    [K in keyof T]?: string[];
};

export type { FormErrors };
