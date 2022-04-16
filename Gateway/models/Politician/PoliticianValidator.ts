import CustomError from "../Error/CustomError";
import Validator from "../Validator";
import Politician from "./Politician";

export default class PoliticianValidator implements Validator<Politician> {
    validate(entity: Politician): void {
        if (!entity.name) {
            throw new CustomError('Politician name is required', 400);
        }
        if (!entity.image) {
            throw new CustomError('Politician image is required', 400);
        }
    }
}