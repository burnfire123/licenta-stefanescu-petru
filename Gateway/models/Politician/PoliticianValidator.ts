import Validator from "../Validator";
import Politician from "./Politician";

export default class PoliticianValidator implements Validator<Politician> {
    validate(entity: Politician): void {
        if (!entity.name) {
            throw new Error('Politician name is required');
        }
        if (!entity.image) {
            throw new Error('Politician image is required');
        }
    }
}