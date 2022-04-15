import { expect } from "chai";
import Party from "../../../models/Party/Party";
import PartyValidator from "../../../models/Party/PartyValidator";

export default function runPartyTests(){
    describe('Party entity', () => {
        describe('Creation', () => {
            it('should create a party', () => {
                const party = new Party(0, 'USR', 'this should be a blob');
                expect(party.name).to.equal('USR');
                expect(party.image).to.equal('this should be a blob');
            });
        });
        describe('Validator', () => {
            const validator = new PartyValidator();
            it('should validate a party', () => {
                const party = new Party(undefined, 'USR', 'this should be a blob');
                expect(() => validator.validate(party)).to.not.throw();
            });
            it('should not validate a party without a name', () => {
                const party = new Party(undefined, '', 'this should be a blob');
                expect(() => validator.validate(party)).to.throw();
            });
            it('should not validate a party without an image', () => {
                const party = new Party(undefined, 'USR', '');
                expect(() => validator.validate(party)).to.throw();
            });
        });
    });
}