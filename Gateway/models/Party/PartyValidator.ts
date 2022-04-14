import Validator from "../Validator";
import Party from "./Party";

export default class PartyValidator implements Validator<Party> {
    validate(party: Party): void {
        if (!party.name) {
            throw new Error('Party name is required');
        }
        if (!party.image) {
            throw new Error('Party image is required');
        }
    }
}