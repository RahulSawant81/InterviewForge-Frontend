/**
 * src\app\shared\utils\validationError.ts
 */

import axios from "axios";

export function getValidationErrors(
    error: unknown
) {

    if (
        axios.isAxiosError(error)
    ) {
        return (
            error.response?.data
                ?.errors ?? {}
        );
    }

    return {};
}