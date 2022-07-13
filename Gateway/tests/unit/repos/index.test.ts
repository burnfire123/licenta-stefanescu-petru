import { getConnection } from "typeorm";
import initConstants from "../../../constants";
import PartyValidator from "../../../models/Party/PartyValidator";
import PartyBuilder from "../../../models/Party/PartyBuilder";
import TypeORMPartyRepo from "../../../repos/PartyRepo/TypeORMPartyRepo";

describe('Repository tests', () => {
    beforeAll(() => {
        return initConstants();
    });
    describe('TypeORMPartyRepo', () => {
        it('Should have no parties at first', async () => {
            const repo = new TypeORMPartyRepo(getConnection('test').manager, new PartyValidator());
            const parties = await repo.findAll();
            expect(parties.length).toBe(0);
        });
        it('Should insert a party', async () => {
            const repo = new TypeORMPartyRepo(getConnection('test').manager, new PartyValidator());
            const party = await repo.create(new PartyBuilder()
                                                    .setName('Test Party')
                                                    .setImage('image')
                                                    .build());
            expect(party.name).toBe('Test Party');
            expect(party.image).toBe('image');
            expect(party.memberships.length).toBe(0);
            expect((await (repo.findAll())).length).toBe(1);
        });
        it('Should find a party', async () => {
            const repo = new TypeORMPartyRepo(getConnection('test').manager, new PartyValidator());
            const party = await repo.create(new PartyBuilder()
                                                    .setName('Test Party')
                                                    .setImage('image')
                                                    .build());
            const foundParty = await repo.find(party.id);
            expect(foundParty?.name).toBe('Test Party');
            expect(foundParty?.image).toBe('image');
            expect(foundParty?.memberships.length).toBe(0);
        });
        it('Should update a party', async () => {
            const repo = new TypeORMPartyRepo(getConnection('test').manager, new PartyValidator());
            const party = await repo.create(new PartyBuilder()
                                                    .setName('Test Party')
                                                    .setImage('image')
                                                    .build());
            const updatedParty = await repo.update(new PartyBuilder()
                                                                .setId(party.id!!)
                                                                .setName('Updated Party')
                                                                .setImage('updatedImage')
                                                                .build());
            expect(updatedParty.name).toBe('Updated Party');
            expect(updatedParty.image).toBe('updatedImage');
            expect(updatedParty.memberships.length).toBe(0);
        });
        it('Should delete a party', async () => {
            const repo = new TypeORMPartyRepo(getConnection('test').manager, new PartyValidator());
            const partiesCount = (await (repo.findAll())).length;
            const party = await repo.create(new PartyBuilder()
                                                    .setName('Test Party')
                                                    .setImage('image')
                                                    .build());
            await repo.delete(party.id!!);
            expect((await (repo.findAll())).length).toBe(partiesCount);
        });
        it('Should find all parties', async () => {
            const repo = new TypeORMPartyRepo(getConnection('test').manager, new PartyValidator());
            const parties = await repo.findAll();
            const initialLength = parties.length;
            expect(parties.length).toBe(initialLength);
            await repo.create(new PartyBuilder()
                                                    .setName('Test Party')
                                                    .setImage('image')
                                                    .build());
            await repo.create(new PartyBuilder()
                                                    .setName('Test Party 2')
                                                    .setImage('image')
                                                    .build());
            const foundParties = await repo.findAll();
            expect(foundParties.length).toBe(initialLength+2);
        });
    });
    afterAll(async () => {
        await getConnection('test').close();
        await getConnection('default').close();
    });
});