import ConflictError from "./ConflictError";

export default class ValidationError extends ConflictError {
  constructor(entityName?: string, type: string = "", errors?: any) {
    const additionalData: any = { type };
    if (errors) {
      additionalData.errors = errors;
    }
    super(`Provided ${entityName || "data"} isn't valid.`, additionalData);
  }
}
