import { expect } from "chai";
import { getConnection } from "typeorm";
import PartyValidator from "../../../models/Party/PartyValidator";
import PartyRepo from "../../../repos/PartyRepo";
import Party from "../../../models/Party/Party";

export default function runPartyRepoTests(){
    describe('Party repository', () => {
        afterEach(async () => {
            await getConnection("test").getRepository(Party).clear();
        });
        describe('Insert party', () => {
            it('should insert a party', async () => {
                const party = new Party(undefined, 'USR', 'this should be a blob');
                const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                const result = await repo.create(party);
                expect(result.id).to.be.greaterThan(0);
                expect(result.name).to.equal('USR');
                expect(result.image).to.equal('this should be a blob');
            });
            it('should not insert an invalid party', async () => {
                const party = new Party(undefined, '', 'this should be a blob');
                const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                expect(repo.create(party)).to.eventually.be.rejected;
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
            it('should not update an invalid party', async () => {
                const party = new Party(undefined, 'USR', 'this should be a blob');
                const repo = new PartyRepo(getConnection("test"), new PartyValidator());
                const result = await repo.create(party);
                const found = await repo.find(result.id);
                found.name = '';
                expect(repo.update(found)).to.eventually.be.rejected;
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
}