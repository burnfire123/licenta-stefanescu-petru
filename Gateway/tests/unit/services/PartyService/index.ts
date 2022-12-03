import { getConnection } from "npm:typeorm";
import PartyRepo from "../../../../repos/PartyRepo/PartyRepo";
import PoliticianRepo from "../../../../repos/PoliticianRepo/PoliticianRepo";
import TypeORMPoliticianRepo from "../../../../repos/PoliticianRepo/TypeORMPoliticianRepo";
import PartyService from "../../../../services/PartyService/PartyService";
import PartyServiceImpl from "../../../../services/PartyService/PartyServiceImpl";
import PartyValidator from "../../../../models/Party/PartyValidator";
import PoliticianValidator from "../../../../models/Politician/PoliticianValidator";
import TypeORMPartyRepo from "../../../../repos/PartyRepo/TypeORMPartyRepo";

export default function runPartyServiceTest() {
    describe('PartyService', () => {
        let partyRepo: PartyRepo;
    let politicianRepo: PoliticianRepo;
    beforeAll(() => {
        const entityManager = getConnection("test").manager;
        partyRepo = new TypeORMPartyRepo(entityManager, new PartyValidator());
        politicianRepo = new TypeORMPoliticianRepo(entityManager, new PoliticianValidator());
    });
    describe('PartyService', () => {
        let partyService: PartyService;
        beforeAll(() => {
            partyService = new PartyServiceImpl(partyRepo, politicianRepo);
        });
        it('Should create a party', async () => {
            const party = await partyService.create('Test party', 'https://test.com');
            expect(party).toBeDefined();
            expect(party.name).toBe('Test party');
            expect(party.image).toBe('https://test.com');
        });
        it('Should find a party by id', async () => {
            const party = await partyService.findById(1);
            expect(party).toBeDefined();
        });
        it('Should find all parties', async () => {
            const parties = await partyService.findAll();
            expect(parties).toBeDefined();
            expect(parties.length).toBeGreaterThan(0);
        });
        it('Should update a party', async () => {
            const party = await partyService.update(1, 'Test party updated', 'https://test.com');
            expect(party).toBeDefined();
            expect(party.name).toBe('Test party updated');
            expect(party.image).toBe('https://test.com');
        });
    });
    });
}