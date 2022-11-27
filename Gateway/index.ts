import "reflect-metadata";
import express, { NextFunction, Request, Response } from 'express';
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
import ArticleRepo from "./repos/ArticleRepo/ArticleRepo";
import TypeORMArticleRepo from "./repos/ArticleRepo/TypeORMArticleRepo";
import ArticleValidator from "./models/Article/ArticleValidator";
import ArticleService from "./services/ArticleService/ArticleService";
import ArticleServiceImpl from "./services/ArticleService/ArticleServiceImpl";
import CustomError from "./models/Error/CustomError";

function httpErrorHandler(err: CustomError, req: Request, res: Response, next: NextFunction) {
    console.error(err.stack);
    res.status(err.statusCode || 500).send(err);
}

async function main(){
    const app = express();
    app.use(express.json({
        limit: '50mb'
    }));
    app.use(cors());
    await initMainDBConnection();
    
    const port = process.env.GATEWAY_PORT || 3000;

    const entityManager = getConnection().manager;
    const partyRepo: PartyRepo = new TypeORMPartyRepo(entityManager, new PartyValidator());
    const politicianRepo: PoliticianRepo = new TypeORMPoliticianRepo(entityManager, new PoliticianValidator());
    const publicationRepo: PublicationRepo = new TypeORMPublicationRepo(entityManager, new PublicationValidator());
    const articleRepo: ArticleRepo = new TypeORMArticleRepo(entityManager, new ArticleValidator());

    const partyService: PartyService = new PartyServiceImpl(partyRepo, politicianRepo);
    const politicianService: PoliticianService = new PoliticianServiceImpl(politicianRepo, partyRepo);
    const publicationService: PublicationService = new PublicationServiceImpl(publicationRepo);
    const articleService: ArticleService = new ArticleServiceImpl(articleRepo, publicationRepo);

    assignRoutes(app, {partyService, politicianService, publicationService, articleService});

    app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        }
    );
}
main();