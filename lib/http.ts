import {
    CREATED,
    NO_CONTENT,
    OK,
    UNAUTHENTICATED,
    UNAUTHORIZED,
} from "@/lib/messages";

const HTTP_STATUS: Record<string, number> = {
    [OK]: 200,
    [CREATED]: 201,
    [NO_CONTENT]: 204,
    [UNAUTHENTICATED]: 401,
    [UNAUTHORIZED]: 403,
};

function getSuccessStatus(message: string, defaultCode = 200) {
    return HTTP_STATUS[message] || defaultCode;
}

function getErrorStatus(message: string, defaultCode = 400) {
    return HTTP_STATUS[message] || defaultCode;
}

export { HTTP_STATUS, getSuccessStatus, getErrorStatus };
