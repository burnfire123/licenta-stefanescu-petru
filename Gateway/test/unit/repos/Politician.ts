import { expect } from "chai";
import { getConnection } from "typeorm";
import PoliticianValidator from "../../../models/Politician/PoliticianValidator";
import PoliticianRepo from "../../../repos/PoliticianRepo";
import Politician from "../../../models/Politician/Politician";

export default function runPoliticianRepoTests(){
    describe('Politician repository', () => {
        afterEach(async () => {
            await getConnection("test").getRepository(Politician).clear();
        });
        describe('Insert politician', () => {
            it('should insert a politician', async () => {
                const politician = new Politician(undefined, 'Klaus Iohannis', 'this should be a blob');
                const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                const result = await repo.create(politician);
                expect(result.id).to.be.greaterThan(0);
                expect(result.name).to.equal('Klaus Iohannis');
                expect(result.image).to.equal('this should be a blob');
            });
            it('should not insert an invalid politician', async () => {
                const politician = new Politician(undefined, '', 'this should be a blob');
                const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                expect(repo.create(politician)).to.eventually.be.rejected;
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
            it('should not update an invalid politician', async () => {
                const politician = new Politician(undefined, 'Klaus Iohannis', 'this should be a blob');
                const repo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
                const result = await repo.create(politician);
                const found = await repo.find(result.id);
                found.name = '';
                expect(repo.update(found)).to.eventually.be.rejected;
            });
        });
    });
}