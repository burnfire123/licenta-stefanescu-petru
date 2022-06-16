import Validator from "../Validator";
import Publication from "./Publication";

export default class PublicationValidator implements Validator<Publication> {
    validate(publication: Publication): void {
        if (!publication.name) {
            throw new Error("Publication name is required");
        }
        if (!publication.url) {
            throw new Error("Publication url is required");
        }
    }
}