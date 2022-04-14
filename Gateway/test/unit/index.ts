import { expect } from 'chai';
import Party from '../../models/Party/Party';
import PartyValidator from '../../models/Party/PartyValidator';
import Politician from '../../models/Politician/Politician';
import PoliticianValidator from '../../models/Politician/PoliticianValidator';

export default function runUnitTests() {
    describe('Unit Tests', () => {
        describe('Politician entity', () => {
            describe('Creation', () => {
                it('should create a politician', () => {
                    const politician = new Politician('Klaus Iohannis', 'this should be a blob');
                    expect(politician.name).to.equal('Klaus Iohannis');
                    expect(politician.image).to.equal('this should be a blob');
                    expect(politician.currentParty).to.be.undefined;
                });
            });
            describe('Validator', () => {
                const validator = new PoliticianValidator();
                it('should validate a politician', () => {
                    const politician = new Politician('Klaus Iohannis', 'this should be a blob');
                    expect(()=>validator.validate(politician)).to.not.throw();
                });
                it('should not validate a politician without a name', () => {
                    const politician = new Politician('', 'this should be a blob');
                    expect(()=>validator.validate(politician)).to.throw();
                });
                it('should not validate a politician without an image', () => {
                    const politician = new Politician('Klaus Iohannis', '');
                    expect(()=>validator.validate(politician)).to.throw();
                });
            });
        });
        describe('Party entity', () => {
            describe('Creation', () => {
                it('should create a party', () => {
                    const party = new Party('CDU', 'this should be a blob');
                    expect(party.name).to.equal('CDU');
                    expect(party.image).to.equal('this should be a blob');
                });
            });
            describe('Validator', () => {
                const validator = new PartyValidator();
                it('should validate a party', () => {
                    const party = new Party('USR', 'this should be a blob');
                    expect(()=>validator.validate(party)).to.not.throw();
                });
                it('should not validate a party without a name', () => {
                    const party = new Party('', 'this should be a blob');
                    expect(()=>validator.validate(party)).to.throw();
                });
                it('should not validate a party without an image', () => {
                    const party = new Party('CDU', '');
                    expect(()=>validator.validate(party)).to.throw();
                });
            });
        });
    });
}