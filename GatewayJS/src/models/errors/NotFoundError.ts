import { CustomHTTPError } from "./CustomError";

export default class NotFoundError extends CustomHTTPError {
    constructor(resourceName: string, additionalData: Partial<{ id: string }> = {}) {
        super("NotFound", `${resourceName} not found.`, "", additionalData, 404);
    }
}