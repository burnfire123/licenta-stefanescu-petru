import { CustomHTTPError } from "./CustomError";

export default class UnauthorizedError extends CustomHTTPError {
    constructor(token?: string) {
        super("Unauthorized", "User isn't authorized", "", { token }, 403);
    }
}