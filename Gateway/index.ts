import express from 'express';
import dotenv from 'dotenv';
import assignRoutes from './views';
import PartyRepo from './repos/PartyRepo';
import initConstants from './constants';
import PartyValidator from './models/Party/PartyValidator';
import { getConnection } from 'typeorm';
import PoliticianValidator from './models/Politician/PoliticianValidator';
import PoliticianRepo from './repos/PoliticianRepo';
import PartyService from './services/PartyService';
import PoliticianService from './services/PoliticianService';
import cors from 'cors';

dotenv.config();

async function main(){
    const app = express();
    app.use(express.json());
    app.use(cors());
    const port = process.env.PORT || 3000;
    
    await initConstants();

    const partyRepo = new PartyRepo(getConnection("default"), new PartyValidator());
    const politicianRepo = new PoliticianRepo(getConnection("default"), new PoliticianValidator());

    const partyService = new PartyService(partyRepo, politicianRepo);
    const politicianService = new PoliticianService(politicianRepo, partyRepo);

    assignRoutes(app, {partyService, politicianService});
    app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        }
    );
    await getConnection("test").close();
    await getConnection("default").close();
}
main();