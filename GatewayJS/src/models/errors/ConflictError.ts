import { CustomHTTPError } from "./CustomError"

export default class ConflictError extends CustomHTTPError {
    constructor(message?: string, additionalData?: object) {
        super("Conflict", message, additionalData, 409);
    }
}