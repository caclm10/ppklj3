import * as z from "zod";

class ValidationError<T extends z.ZodTypeAny> extends Error {
    constructor(
        protected error: z.ZodError<z.core.output<T>>,
        message = "Validation error"
    ) {
        super(message || "Validation error");

        Object.setPrototypeOf(this, ValidationError.prototype);
    }

    actionResponse() {
        return {
            success: false,
            errors: z.flattenError(this.error).fieldErrors,
        };
    }
}

function isValidationError(
    error: unknown
): error is ValidationError<z.ZodTypeAny> {
    return error instanceof ValidationError;
}

function validate<T extends z.ZodTypeAny, Cleaned = z.infer<T>>(
    schema: T,
    payload: unknown,
    cleanPayloadFn?: (data: z.infer<T>) => Cleaned
) {
    const validation = schema.safeParse(payload);

    if (!validation.success) {
        throw new ValidationError(validation.error);
    }

    return {
        data: cleanPayloadFn
            ? cleanPayloadFn(validation.data)
            : validation.data,
    };
}

export { ValidationError, isValidationError, validate };
