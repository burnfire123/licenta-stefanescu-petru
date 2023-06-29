import ConflictError from "./ConflictError";

export default class UserExistsError extends ConflictError {
    constructor(additionalData?: object) {
        super("User already exists", "USERNAME_EXISTS", additionalData);
    }
}