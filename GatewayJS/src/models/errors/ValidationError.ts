import ConflictError from "./ConflictError"

export default class ValidationError extends ConflictError {
    constructor(entityName?: string, type: string='', errors?: any) {
        super(`Provided ${entityName || "data"} isn't valid.`, { ...errors, type });
    }
}