import { CustomHTTPError } from "./CustomError"

export default class ConflictError extends CustomHTTPError {
    constructor(message?: string, type?: string, additionalData?: object) {
        super("Conflict", message, type, additionalData, 409);
    }
}