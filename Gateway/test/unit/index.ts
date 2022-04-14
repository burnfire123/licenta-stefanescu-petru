import { expect } from 'chai';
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
    });
}