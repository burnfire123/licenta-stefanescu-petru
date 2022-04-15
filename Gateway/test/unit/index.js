"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = __importStar(require("chai"));
const Party_1 = __importDefault(require("../../models/Party/Party"));
const PartyValidator_1 = __importDefault(require("../../models/Party/PartyValidator"));
const Politician_1 = __importDefault(require("../../models/Politician/Politician"));
const PoliticianValidator_1 = __importDefault(require("../../models/Politician/PoliticianValidator"));
const PartyRepo_1 = __importDefault(require("../../repos/PartyRepo"));
const typeorm_1 = require("typeorm");
const chai_as_promised_1 = __importDefault(require("chai-as-promised"));
const PoliticianRepo_1 = __importDefault(require("../../repos/PoliticianRepo"));
chai_1.default.use(chai_as_promised_1.default);
function runUnitTests() {
    describe('Unit Tests', () => {
        describe('Domain', () => {
            describe('Politician entity', () => {
                describe('Creation', () => {
                    it('should create a politician', () => {
                        const politician = new Politician_1.default(0, 'Klaus Iohannis', 'this should be a blob');
                        chai_1.expect(politician.id).to.equal(0);
                        chai_1.expect(politician.name).to.equal('Klaus Iohannis');
                        chai_1.expect(politician.image).to.equal('this should be a blob');
                        chai_1.expect(politician.currentParty).to.be.undefined;
                    });
                });
                describe('Validator', () => {
                    const validator = new PoliticianValidator_1.default();
                    it('should validate a politician', () => {
                        const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                        chai_1.expect(() => validator.validate(politician)).to.not.throw();
                    });
                    it('should not validate a politician without a name', () => {
                        const politician = new Politician_1.default(undefined, '', 'this should be a blob');
                        chai_1.expect(() => validator.validate(politician)).to.throw();
                    });
                    it('should not validate a politician without an image', () => {
                        const politician = new Politician_1.default(undefined, 'Klaus Iohannis', '');
                        chai_1.expect(() => validator.validate(politician)).to.throw();
                    });
                });
            });
            describe('Party entity', () => {
                describe('Creation', () => {
                    it('should create a party', () => {
                        const party = new Party_1.default(0, 'USR', 'this should be a blob');
                        chai_1.expect(party.name).to.equal('USR');
                        chai_1.expect(party.image).to.equal('this should be a blob');
                    });
                });
                describe('Validator', () => {
                    const validator = new PartyValidator_1.default();
                    it('should validate a party', () => {
                        const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                        chai_1.expect(() => validator.validate(party)).to.not.throw();
                    });
                    it('should not validate a party without a name', () => {
                        const party = new Party_1.default(undefined, '', 'this should be a blob');
                        chai_1.expect(() => validator.validate(party)).to.throw();
                    });
                    it('should not validate a party without an image', () => {
                        const party = new Party_1.default(undefined, 'USR', '');
                        chai_1.expect(() => validator.validate(party)).to.throw();
                    });
                });
            });
        });
        describe('Repository', () => {
            describe('Party repository', () => {
                describe('Insert party', () => {
                    it('should insert a party', async () => {
                        const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        const result = await repo.create(party);
                        chai_1.expect(result.id).to.be.greaterThan(0);
                        chai_1.expect(result.name).to.equal('USR');
                        chai_1.expect(result.image).to.equal('this should be a blob');
                    });
                });
                describe('Find party', () => {
                    it('should find a party', async () => {
                        const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        const result = await repo.create(party);
                        const found = await repo.find(result.id);
                        chai_1.expect(found.id).to.equal(result.id);
                        chai_1.expect(found.name).to.equal('USR');
                        chai_1.expect(found.image).to.equal('this should be a blob');
                    });
                });
                describe('Find all parties', () => {
                    it('should find all parties', async () => {
                        const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        await repo.create(party);
                        const result = await repo.findAll();
                        chai_1.expect(result.length).to.be.greaterThan(0);
                    });
                });
                describe('Update party', () => {
                    beforeEach(async () => {
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        const result = await repo.findAll();
                        for (const party of result) {
                            await repo.delete(party.id);
                        }
                    });
                    it('should update a party', async () => {
                        const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        const result = await repo.create(party);
                        const found = await repo.find(result.id);
                        found.name = 'USR2';
                        const updated = await repo.update(found);
                        chai_1.expect(updated.id).to.equal(result.id);
                        chai_1.expect(updated.name).to.equal('USR2');
                        chai_1.expect(updated.image).to.equal('this should be a blob');
                    });
                    it("should not update a party that doesn't exist", async () => {
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        chai_1.expect(repo.update(new Party_1.default(undefined, 'USR', 'this should be a blob'))).to.eventually.be.rejected;
                    });
                });
                describe('Delete party', () => {
                    it('should delete a party', async () => {
                        const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        const result = await repo.create(party);
                        const found = await repo.find(result.id);
                        chai_1.expect(found.id).to.equal(result.id);
                        chai_1.expect(found.name).to.equal('USR');
                        chai_1.expect(found.image).to.equal('this should be a blob');
                        chai_1.expect(found.id).to.not.be.undefined;
                        await repo.delete(found.id);
                    });
                    it("should not delete a party that doesn't exist", async () => {
                        const repo = new PartyRepo_1.default(typeorm_1.getConnection(), new PartyValidator_1.default());
                        chai_1.expect(repo.delete(0)).to.eventually.be.rejected;
                    });
                });
            });
            describe('Politician repository', () => {
                describe('Insert politician', () => {
                    it('should insert a politician', async () => {
                        const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo_1.default(typeorm_1.getConnection(), new PoliticianValidator_1.default());
                        const result = await repo.create(politician);
                        chai_1.expect(result.id).to.be.greaterThan(0);
                        chai_1.expect(result.name).to.equal('Klaus Iohannis');
                        chai_1.expect(result.image).to.equal('this should be a blob');
                    });
                });
                describe('Find politician', () => {
                    it('should find a politician', async () => {
                        const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo_1.default(typeorm_1.getConnection(), new PoliticianValidator_1.default());
                        const result = await repo.create(politician);
                        const found = await repo.find(result.id);
                        chai_1.expect(found.id).to.equal(result.id);
                        chai_1.expect(found.name).to.equal('Klaus Iohannis');
                        chai_1.expect(found.image).to.equal('this should be a blob');
                    });
                    it('should throw an error if the politician does not exist', async () => {
                        const repo = new PoliticianRepo_1.default(typeorm_1.getConnection(), new PoliticianValidator_1.default());
                        chai_1.expect(repo.find(0)).to.eventually.be.rejected;
                    });
                });
                describe('Find all politicians', () => {
                    it('should find all politicians', async () => {
                        const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo_1.default(typeorm_1.getConnection(), new PoliticianValidator_1.default());
                        await repo.create(politician);
                        const result = await repo.findAll();
                        chai_1.expect(result.length).to.be.greaterThan(0);
                    });
                });
                describe('Update politician', () => {
                    beforeEach(async () => {
                        const repo = new PoliticianRepo_1.default(typeorm_1.getConnection(), new PoliticianValidator_1.default());
                        const result = await repo.findAll();
                        for (const politician of result) {
                            await repo.delete(politician.id);
                        }
                    });
                    it('should update a politician', async () => {
                        const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                        const repo = new PoliticianRepo_1.default(typeorm_1.getConnection(), new PoliticianValidator_1.default());
                        const result = await repo.create(politician);
                        const found = await repo.find(result.id);
                        found.name = 'Klaus Iohannis2';
                        const updated = await repo.update(found);
                        chai_1.expect(updated.id).to.equal(result.id);
                        chai_1.expect(updated.name).to.equal('Klaus Iohannis2');
                        chai_1.expect(updated.image).to.equal('this should be a blob');
                    });
                    it("should not update a politician that doesn't exist", async () => {
                        const repo = new PoliticianRepo_1.default(typeorm_1.getConnection(), new PoliticianValidator_1.default());
                        chai_1.expect(repo.update(new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob'))).to.eventually.be.rejected;
                    });
                });
            });
        });
    });
}
exports.default = runUnitTests;
