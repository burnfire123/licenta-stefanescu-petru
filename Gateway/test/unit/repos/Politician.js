"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const typeorm_1 = require("typeorm");
const PoliticianValidator_1 = __importDefault(require("../../../models/Politician/PoliticianValidator"));
const PoliticianRepo_1 = __importDefault(require("../../../repos/PoliticianRepo"));
const Politician_1 = __importDefault(require("../../../models/Politician/Politician"));
function runPoliticianRepoTests() {
    describe('Politician repository', () => {
        afterEach(async () => {
            await typeorm_1.getConnection("test").getRepository(Politician_1.default).clear();
        });
        describe('Insert politician', () => {
            it('should insert a politician', async () => {
                const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                const result = await repo.create(politician);
                chai_1.expect(result.id).to.be.greaterThan(0);
                chai_1.expect(result.name).to.equal('Klaus Iohannis');
                chai_1.expect(result.image).to.equal('this should be a blob');
            });
            it('should not insert an invalid politician', async () => {
                const politician = new Politician_1.default(undefined, '', 'this should be a blob');
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                chai_1.expect(repo.create(politician)).to.eventually.be.rejected;
            });
        });
        describe('Find politician', () => {
            it('should find a politician', async () => {
                const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                const result = await repo.create(politician);
                const found = await repo.find(result.id);
                chai_1.expect(found.id).to.equal(result.id);
                chai_1.expect(found.name).to.equal('Klaus Iohannis');
                chai_1.expect(found.image).to.equal('this should be a blob');
            });
            it('should throw an error if the politician does not exist', async () => {
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                chai_1.expect(repo.find(0)).to.eventually.be.rejected;
            });
        });
        describe('Find all politicians', () => {
            it('should find all politicians', async () => {
                const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                await repo.create(politician);
                const result = await repo.findAll();
                chai_1.expect(result.length).to.be.greaterThan(0);
            });
        });
        describe('Update politician', () => {
            beforeEach(async () => {
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                const result = await repo.findAll();
                for (const politician of result) {
                    await repo.delete(politician.id);
                }
            });
            it('should update a politician', async () => {
                const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                const result = await repo.create(politician);
                const found = await repo.find(result.id);
                found.name = 'Klaus Iohannis2';
                const updated = await repo.update(found);
                chai_1.expect(updated.id).to.equal(result.id);
                chai_1.expect(updated.name).to.equal('Klaus Iohannis2');
                chai_1.expect(updated.image).to.equal('this should be a blob');
            });
            it("should not update a politician that doesn't exist", async () => {
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                chai_1.expect(repo.update(new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob'))).to.eventually.be.rejected;
            });
            it('should not update an invalid politician', async () => {
                const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                const repo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
                const result = await repo.create(politician);
                const found = await repo.find(result.id);
                found.name = '';
                chai_1.expect(repo.update(found)).to.eventually.be.rejected;
            });
        });
    });
}
exports.default = runPoliticianRepoTests;
