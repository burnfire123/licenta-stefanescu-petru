import CustomError from "./CustomError.ts";

export default class ValidationError extends CustomError {
    constructor(entityName: string, reason: string) {
        super(`Provided ${entityName} is not valid. Reason(s): ${reason}`, 422);
    }
}