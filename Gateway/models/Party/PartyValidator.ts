import CustomError from "../Error/CustomError";
import Validator from "../Validator";
import Party from "./Party";

export default class PartyValidator implements Validator<Party> {
    validate(party: Party): void {
        if (!party.name) {
            throw new CustomError('Party name is required', 400);
        }
        if (!party.image) {
            throw new CustomError('Party image is required', 400);
        }
    }
}