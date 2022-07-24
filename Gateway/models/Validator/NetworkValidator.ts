import ValidationError from "../Error/ValidationError";
import Validator from "./Validator";

export default abstract class NetworkValidator<T> implements Validator<T> {
    validate(entity: T & {constructor: {name: string}}): void {
        const reasons = this.performChecks(entity);
        if (reasons.length) {
            throw new ValidationError(entity.constructor.name, reasons.reduce((acc, cur) => `${acc} ${cur}`));
        }
    }
    protected abstract performChecks(entity: T): string[];
}