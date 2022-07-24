import CustomError from "../Error/CustomError";
import NetworkValidator from "../Validator/NetworkValidator";
import Party from "./Party";

export default class PartyValidator extends NetworkValidator<Party> {
    protected performChecks(entity: Party): string[] {
        const errors: string[] = [];
        if (!entity.name) {
            errors.push('Party name is required');
        }
        if (!entity.image) {
            errors.push('Party image is required');
        }
        return errors;
    }
}