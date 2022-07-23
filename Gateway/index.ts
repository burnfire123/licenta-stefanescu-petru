import "reflect-metadata";
import express from 'express';
import assignRoutes from './views';
import TypeORMPartyRepo from './repos/PartyRepo/TypeORMPartyRepo';
import {initMainDBConnection} from './constants';
import PartyValidator from './models/Party/PartyValidator';
import { getConnection } from 'typeorm';
import PoliticianValidator from './models/Politician/PoliticianValidator';
import TypeORMPoliticianRepo from './repos/PoliticianRepo/TypeORMPoliticianRepo';
import PartyServiceImpl from './services/PartyService/PartyServiceImpl';
import PoliticianServiceImpl from './services/PoliticianService/PoliticianServiceImpl';
import cors from 'cors';
import PartyRepo from "./repos/PartyRepo/PartyRepo";
import PoliticianRepo from "./repos/PoliticianRepo/PoliticianRepo";
import PartyService from "./services/PartyService/PartyService";
import PoliticianService from "./services/PoliticianService/PoliticianService";
import PublicationRepo from "./repos/PublicationRepo/PublicationRepo";
import TypeORMPublicationRepo from "./repos/PublicationRepo/TypeORMPublicationRepo";
import PublicationValidator from "./models/Publication/PublicationValidator";
import PublicationService from "./services/PublicationService/PublicationService";
import PublicationServiceImpl from "./services/PublicationService/PublicationServiceImpl";

async function main(){
    const app = express();
    app.use(express.json({
        limit: '50mb'
    }));
    app.use(cors());
    const port = process.env.PORT || 3000;
    
    await initMainDBConnection();

    const entityManager = getConnection().manager;
    const partyRepo: PartyRepo = new TypeORMPartyRepo(entityManager, new PartyValidator());
    const politicianRepo: PoliticianRepo = new TypeORMPoliticianRepo(entityManager, new PoliticianValidator());
    const publicationRepo: PublicationRepo = new TypeORMPublicationRepo(entityManager, new PublicationValidator());

    const partyService: PartyService = new PartyServiceImpl(partyRepo, politicianRepo);
    const politicianService: PoliticianService = new PoliticianServiceImpl(politicianRepo, partyRepo);
    const publicationService: PublicationService = new PublicationServiceImpl(publicationRepo);

    assignRoutes(app, {partyService, politicianService, publicationService});
    app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        }
    );
}
main();