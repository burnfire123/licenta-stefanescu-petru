import chai, { expect } from 'chai';
import Party from '../../models/Party/Party';
import PartyValidator from '../../models/Party/PartyValidator';
import Politician from '../../models/Politician/Politician';
import PoliticianValidator from '../../models/Politician/PoliticianValidator';
import PartyRepo from '../../repos/PartyRepo';
import { getConnection} from 'typeorm';
import chaiAsPromised from 'chai-as-promised';
import PoliticianRepo from '../../repos/PoliticianRepo';

chai.use(chaiAsPromised);

export default function runUnitTests() {
    describe('Unit Tests', () => {
        describe('Domain', () => {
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
        });
        describe('Repository', () => {
            describe('Party repository', () => {
                describe('Insert party', () => {
                    it('should insert a party', async () => {
                        const party = new Party(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        const result = await repo.create(party);
                        expect(result.id).to.be.greaterThan(0);
                        expect(result.name).to.equal('USR');
                        expect(result.image).to.equal('this should be a blob');
                    });
                });
                describe('Find party', () => {
                    it('should find a party', async () => {
                        const party = new Party(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        const result = await repo.create(party);
                        const found = await repo.find(result.id);
                        expect(found.id).to.equal(result.id);
                        expect(found.name).to.equal('USR');
                        expect(found.image).to.equal('this should be a blob');
                    });
                });
                describe('Find all parties', () => {
                    it('should find all parties', async () => {
                        const party = new Party(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        await repo.create(party);
                        const result = await repo.findAll();
                        expect(result.length).to.be.greaterThan(0);
                    });
                });
                describe('Update party', () => {
                    beforeEach(async () => {
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        const result = await repo.findAll();
                        for (const party of result) {
                            await repo.delete(party.id as number);
                        }
                    });
                    it('should update a party', async () => {
                        const party = new Party(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        const result = await repo.create(party);
                        const found = await repo.find(result.id);
                        found.name = 'USR2';
                        const updated = await repo.update(found);
                        expect(updated.id).to.equal(result.id);
                        expect(updated.name).to.equal('USR2');
                        expect(updated.image).to.equal('this should be a blob');
                    });
                    it("should not update a party that doesn't exist", async () => {
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        expect(repo.update(new Party(undefined, 'USR', 'this should be a blob'))).to.eventually.be.rejected;
                    });
                });
                describe('Delete party', () => {
                    it('should delete a party', async () => {
                        const party = new Party(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        const result = await repo.create(party);
                        const found = await repo.find(result.id);
                        expect(found.id).to.equal(result.id);
                        expect(found.name).to.equal('USR');
                        expect(found.image).to.equal('this should be a blob');
                        expect(found.id).to.not.be.undefined;
                        await repo.delete(found.id as number);
                    });
                    it("should not delete a party that doesn't exist", async () => {
                        const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                        expect(repo.delete(0)).to.eventually.be.rejected;
                    });
                });
            });
            describe('Politician repository', () => {
                describe('Insert politician', () => {
                    it('should insert a politician', async () => {
                        const politician = new Politician(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                        const result = await repo.create(politician);
                        expect(result.id).to.be.greaterThan(0);
                        expect(result.name).to.equal('Klaus Iohannis');
                        expect(result.image).to.equal('this should be a blob');
                    });
                });
                describe('Find politician', () => {
                    it('should find a politician', async () => {
                        const politician = new Politician(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                        const result = await repo.create(politician);
                        const found = await repo.find(result.id);
                        expect(found.id).to.equal(result.id);
                        expect(found.name).to.equal('Klaus Iohannis');
                        expect(found.image).to.equal('this should be a blob');
                    });
                    it('should throw an error if the politician does not exist', async () => {
                        const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                        expect(repo.find(0)).to.eventually.be.rejected;
                    });
                });
                describe('Find all politicians', () => {
                    it('should find all politicians', async () => {
                        const politician = new Politician(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                        await repo.create(politician);
                        const result = await repo.findAll();
                        expect(result.length).to.be.greaterThan(0);
                    });
                });
                describe('Update politician', () => {
                    beforeEach(async () => {
                        const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                        const result = await repo.findAll();
                        for (const politician of result) {
                            await repo.delete(politician.id as number);
                        }
                    });
                    it('should update a politician', async () => {
                        const politician = new Politician(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                        const result = await repo.create(politician);
                        const found = await repo.find(result.id);
                        found.name = 'Klaus Iohannis2';
                        const updated = await repo.update(found);
                        expect(updated.id).to.equal(result.id);
                        expect(updated.name).to.equal('Klaus Iohannis2');
                        expect(updated.image).to.equal('this should be a blob');
                    });
                    it("should not update a politician that doesn't exist", async () => {
                        const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                        expect(repo.update(new Politician(undefined, 'Klaus Iohannis', 'this should be a blob'))).to.eventually.be.rejected;
                    });
                });
            });
        });
    });
}