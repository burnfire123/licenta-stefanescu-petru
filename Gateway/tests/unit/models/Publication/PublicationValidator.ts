import Publication from "../../../../models/Publication/Publication";
import PublicationValidator from "../../../../models/Publication/PublicationValidator";

export default function runPublicationValidatorTest() {
    describe('PublicationValidator', () => {
        it('should create an instance', () => {
            //create an instance of the class
            const publicationValidator = new PublicationValidator();
            //create a publication
            const publication = new Publication(1, 'name', 'url', [], 'source');
            //validate the publication
            publicationValidator.validate(publication);
        });
        it('should throw an error if the publication name is not provided', () => {
            //create an instance of the class
            const publicationValidator = new PublicationValidator();
            //create a publication
            const publication = new Publication(1, "", 'url', [], 'source');
            //validate the publication
            expect(() => publicationValidator.validate(publication)).toThrow();
        });
        it('should throw an error if the publication url is not provided', () => {
            //create an instance of the class
            const publicationValidator = new PublicationValidator();
            //create a publication
            const publication = new Publication(1, 'name', "", [], 'source');
            //validate the publication
            expect(() => publicationValidator.validate(publication)).toThrow();
        });
        it('should not throw an error if the publication data source is not provided', () => {
            //create an instance of the class
            const publicationValidator = new PublicationValidator();
            //create a publication
            const publication = new Publication(1, 'name', 'url', [], "");
            //validate the publication
            expect(() => publicationValidator.validate(publication)).not.toThrow();
        });
    });
}