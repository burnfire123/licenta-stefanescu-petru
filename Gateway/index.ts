import express from "npm:express";
import cors from "npm:cors";
import { initMainDBConnection } from "./constants.ts";
import { PartyValidator,PoliticianValidator,ArticleValidator, PublicationValidator } from "./models/index.ts";
import { PartyRepo,PoliticianRepo,PublicationRepo,ArticleRepo, PartyDenoDBRepo, PoliticianDenoDBRepo, PublicationDenoDBRepo, ArticleDenoDBRepo } from "./repos/index.ts";
import { PartyServiceImpl,PoliticianService,PoliticianServiceImpl,PublicationService,PublicationServiceImpl,ArticleService, PartyService, ArticleServiceImpl } from "./services/index.ts";

async function main(){
    const app = express();
    app.use(express.json({
        limit: '50mb'
    }));
    app.use(cors());
    await initMainDBConnection();
    
    const port = Deno.env.get('GATEWAY_PORT') || 3000;

    const partyRepo: PartyRepo = new PartyDenoDBRepo(new PartyValidator());
    const politicianRepo: PoliticianRepo = new PoliticianDenoDBRepo(new PoliticianValidator());
    const publicationRepo: PublicationRepo = new PublicationDenoDBRepo(new PublicationValidator());
    const articleRepo: ArticleRepo = new ArticleDenoDBRepo(new ArticleValidator());

    const partyService: PartyService = new PartyServiceImpl(partyRepo, politicianRepo);
    const politicianService: PoliticianService = new PoliticianServiceImpl(politicianRepo, partyRepo);
    const publicationService: PublicationService = new PublicationServiceImpl(publicationRepo);
    const articleService: ArticleService = new ArticleServiceImpl(articleRepo, publicationRepo);

    app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        }
    );
}
main();