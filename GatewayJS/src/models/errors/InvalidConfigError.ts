import { CustomError } from "./CustomError";

export class InvalidConfigError extends CustomError {
    constructor() {
        super("InvalidConfig", "Invalid configurations provided", "", {
            environment: process.env
        });
    }
}