"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const typeorm_1 = require("typeorm");
const PartyValidator_1 = __importDefault(require("../../../models/Party/PartyValidator"));
const PartyRepo_1 = __importDefault(require("../../../repos/PartyRepo"));
const Party_1 = __importDefault(require("../../../models/Party/Party"));
function runPartyRepoTests() {
    describe('Party repository', () => {
        afterEach(async () => {
            await typeorm_1.getConnection("test").getRepository(Party_1.default).clear();
        });
        describe('Insert party', () => {
            it('should insert a party', async () => {
                const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                const result = await repo.create(party);
                chai_1.expect(result.id).to.be.greaterThan(0);
                chai_1.expect(result.name).to.equal('USR');
                chai_1.expect(result.image).to.equal('this should be a blob');
            });
            it('should not insert an invalid party', async () => {
                const party = new Party_1.default(undefined, '', 'this should be a blob');
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                chai_1.expect(repo.create(party)).to.eventually.be.rejected;
            });
        });
        describe('Find party', () => {
            it('should find a party', async () => {
                const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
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
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                await repo.create(party);
                const result = await repo.findAll();
                chai_1.expect(result.length).to.be.greaterThan(0);
            });
        });
        describe('Update party', () => {
            beforeEach(async () => {
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                const result = await repo.findAll();
                for (const party of result) {
                    await repo.delete(party.id);
                }
            });
            it('should update a party', async () => {
                const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                const result = await repo.create(party);
                const found = await repo.find(result.id);
                found.name = 'USR2';
                const updated = await repo.update(found);
                chai_1.expect(updated.id).to.equal(result.id);
                chai_1.expect(updated.name).to.equal('USR2');
                chai_1.expect(updated.image).to.equal('this should be a blob');
            });
            it("should not update a party that doesn't exist", async () => {
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                chai_1.expect(repo.update(new Party_1.default(undefined, 'USR', 'this should be a blob'))).to.eventually.be.rejected;
            });
            it('should not update an invalid party', async () => {
                const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                const result = await repo.create(party);
                const found = await repo.find(result.id);
                found.name = '';
                chai_1.expect(repo.update(found)).to.eventually.be.rejected;
            });
        });
        describe('Delete party', () => {
            it('should delete a party', async () => {
                const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                const result = await repo.create(party);
                const found = await repo.find(result.id);
                chai_1.expect(found.id).to.equal(result.id);
                chai_1.expect(found.name).to.equal('USR');
                chai_1.expect(found.image).to.equal('this should be a blob');
                chai_1.expect(found.id).to.not.be.undefined;
                await repo.delete(found.id);
            });
            it("should not delete a party that doesn't exist", async () => {
                const repo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
                chai_1.expect(repo.delete(0)).to.eventually.be.rejected;
            });
        });
    });
}
exports.default = runPartyRepoTests;
