import NetworkValidator from "../Validator/NetworkValidator";
import Publication from "./Publication";

export default class PublicationValidator extends NetworkValidator<Publication> {
    protected performChecks(entity: Publication): string[] {
        const errors: string[] = [];
        if (!entity.name) {
            errors.push("Publication name is required");
        }
        if (!entity.url) {
            errors.push("Publication url is required");
        }

        return errors;
    }
}