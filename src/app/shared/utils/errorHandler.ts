/**
 * src/app/shared/utils/errorHandler.ts
 */
import axios from "axios";

export function getErrorMessage(
    error: unknown
): string {

    if (
        axios.isAxiosError(error)
    ) {

        const data = error.response?.data;

        if (data?.message) {
            return data.message;
        }

        return "Request failed";
    }

    if (
        error instanceof Error
    ) {
        return error.message;
    }

    return "Something went wrong";
}