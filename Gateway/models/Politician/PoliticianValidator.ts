import Validator from "../Validator";
import Politician from "./Politician";

export default class PoliticianValidator implements Validator<Politician> {
    validate(entity: Politician): void {
        if (!entity.name) {
            throw new Error('Name is required');
        }
        if (!entity.image) {
            throw new Error('Picture is required');
        }
    }
}