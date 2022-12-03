import express, { NextFunction, Request, Response } from 'npm:express@latest';
import assignRoutes from './views/index.ts';
import TypeORMPartyRepo from './repos/PartyRepo/TypeORMPartyRepo.ts';
import {initMainDBConnection} from './constants.ts';
import PartyValidator from './models/Party/PartyValidator.ts';
import PoliticianValidator from './models/Politician/PoliticianValidator.ts';
import TypeORMPoliticianRepo from './repos/PoliticianRepo/TypeORMPoliticianRepo.ts';
import PartyServiceImpl from './services/PartyService/PartyServiceImpl.ts';
import PoliticianServiceImpl from './services/PoliticianService/PoliticianServiceImpl.ts';
import cors from 'npm:cors@latest';
import PartyRepo from "./repos/PartyRepo/PartyRepo.ts";
import PoliticianRepo from "./repos/PoliticianRepo/PoliticianRepo.ts";
import PartyService from "./services/PartyService/PartyService.ts";
import PoliticianService from "./services/PoliticianService/PoliticianService.ts";
import PublicationRepo from "./repos/PublicationRepo/PublicationRepo.ts";
import TypeORMPublicationRepo from "./repos/PublicationRepo/TypeORMPublicationRepo.ts";
import PublicationValidator from "./models/Publication/PublicationValidator.ts";
import PublicationService from "./services/PublicationService/PublicationService.ts";
import PublicationServiceImpl from "./services/PublicationService/PublicationServiceImpl.ts";
import ArticleRepo from "./repos/ArticleRepo/ArticleRepo.ts";
import TypeORMArticleRepo from "./repos/ArticleRepo/TypeORMArticleRepo.ts";
import ArticleValidator from "./models/Article/ArticleValidator.ts";
import ArticleService from "./services/ArticleService/ArticleService.ts";
import ArticleServiceImpl from "./services/ArticleService/ArticleServiceImpl.ts";
import CustomError from "./models/Error/CustomError.ts";

function httpErrorHandler(err: CustomError, req: Request, res: Response, next: NextFunction) {
    console.error(err.stack);
    res.status(err.statusCode || 500).send(err);
}

function main(){
    const app = express();
    app.use(express.json({
        limit: '50mb'
    }));
    app.use(cors());
    const mainConnection = initMainDBConnection();
    
    const port = Deno.env.get('GATEWAY_PORT') || 3000;

    const entityManager = mainConnection.createEntityManager();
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