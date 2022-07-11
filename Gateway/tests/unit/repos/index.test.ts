import { getConnection } from "typeorm";
import initConstants from "../../../constants";
import PartyValidator from "../../../models/Party/PartyValidator";
import PartyRepo from "../../../repos/PartyRepo";

describe('Repository tests', () => {
    beforeAll(async () => {
        await initConstants();
    });
    describe('PartyRepo', () => {
        it('Should have no parties at first', async () => {
            const repo = new PartyRepo(getConnection('test').manager, new PartyValidator());
            const parties = await repo.findAll();
            expect(parties.length).toBe(0);
        });
    });
    afterAll(async () => {
        const connection = getConnection('test');
        await connection.close();
    });
});