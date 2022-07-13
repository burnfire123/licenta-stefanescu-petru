import "reflect-metadata";
import express from 'express';
import assignRoutes from './views';
import TypeORMPartyRepo from './repos/PartyRepo/TypeORMPartyRepo';
import initConstants from './constants';
import PartyValidator from './models/Party/PartyValidator';
import { getConnection } from 'typeorm';
import PoliticianValidator from './models/Politician/PoliticianValidator';
import TypeORMPoliticianRepo from './repos/PoliticianRepo/TypeORMPoliticianRepo';
import PartyService from './services/PartyService';
import PoliticianService from './services/PoliticianService';
import cors from 'cors';
import PartyRepo from "./repos/PartyRepo/PartyRepo";
import PoliticianRepo from "./repos/PoliticianRepo/PoliticianRepo";

async function main(){
    const app = express();
    app.use(express.json({
        limit: '50mb'
    }));
    app.use(cors());
    const port = process.env.PORT || 3000;
    
    await initConstants();

    const entityManager = getConnection().manager;
    const partyRepo: PartyRepo = new TypeORMPartyRepo(entityManager, new PartyValidator());
    const politicianRepo: PoliticianRepo = new TypeORMPoliticianRepo(entityManager, new PoliticianValidator());

    const partyService = new PartyService(partyRepo, politicianRepo);
    const politicianService = new PoliticianService(politicianRepo, partyRepo);

    assignRoutes(app, {partyService, politicianService});
    app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        }
    );
}
main();