import { getConnection } from 'typeorm';
import initConstants from '../../../constants';
import PartyRepo from '../../../repos/PartyRepo/PartyRepo';
import PoliticianRepo from '../../../repos/PoliticianRepo/PoliticianRepo';
import TypeORMPartyRepo from '../../../repos/PartyRepo/TypeORMPartyRepo';
import TypeORMPoliticianRepo from '../../../repos/PoliticianRepo/TypeORMPoliticianRepo';
import PartyValidator from '../../../models/Party/PartyValidator';
import PoliticianValidator from '../../../models/Politician/PoliticianValidator';
import PartyServiceImpl from '../../../services/PartyService/PartyServiceImpl';
import PoliticianServiceImpl from '../../../services/PoliticianService/PoliticianServiceImpl';
import PartyService from '../../../services/PartyService/PartyService';
import PoliticianService from '../../../services/PoliticianService/PoliticianService';

describe('Services tests', () => {
    let partyRepo: PartyRepo;
    let politicianRepo: PoliticianRepo;
    beforeAll(async () => {
        await initConstants();
        const entityManager = getConnection().manager;
        partyRepo = new TypeORMPartyRepo(entityManager, new PartyValidator());
        politicianRepo = new TypeORMPoliticianRepo(entityManager, new PoliticianValidator());
    });
    describe('PartyService', () => {
        const partyService: PartyService = new PartyServiceImpl(partyRepo, politicianRepo);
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
    afterAll(async () => {
        await getConnection().close();
    });
});