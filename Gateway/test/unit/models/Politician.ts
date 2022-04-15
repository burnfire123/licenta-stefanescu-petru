import { expect } from "chai";
import Politician from "../../../models/Politician/Politician";
import PoliticianValidator from "../../../models/Politician/PoliticianValidator";

export default function runPoliticianTests(){
    describe('Politician entity', () => {
        describe('Creation', () => {
            it('should create a politician', () => {
                const politician = new Politician(0, 'Klaus Iohannis', 'this should be a blob');
                expect(politician.id).to.equal(0);
                expect(politician.name).to.equal('Klaus Iohannis');
                expect(politician.image).to.equal('this should be a blob');
                expect(politician.currentParty).to.be.undefined;
            });
        });
        describe('Validator', () => {
            const validator = new PoliticianValidator();
            it('should validate a politician', () => {
                const politician = new Politician(undefined, 'Klaus Iohannis', 'this should be a blob');
                expect(() => validator.validate(politician)).to.not.throw();
            });
            it('should not validate a politician without a name', () => {
                const politician = new Politician(undefined, '', 'this should be a blob');
                expect(() => validator.validate(politician)).to.throw();
            });
            it('should not validate a politician without an image', () => {
                const politician = new Politician(undefined, 'Klaus Iohannis', '');
                expect(() => validator.validate(politician)).to.throw();
            });
        });
    });
}