import CustomError from "../Error/CustomError";
import NetworkValidator from "../Validator/NetworkValidator";
import Politician from "./Politician";

export default class PoliticianValidator extends NetworkValidator<Politician> {
    protected performChecks(entity: Politician): string[] {
        const errors: string[] = [];
        if (!entity.name) {
            errors.push('Politician name is required');
        }
        if (!entity.image) {
            errors.push('Politician image is required');
        }

        return errors;
    }
}