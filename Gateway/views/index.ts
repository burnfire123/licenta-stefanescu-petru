import * as express from "npm:express";
import ArticleService from "../services/ArticleService/ArticleService.ts";
import PartyService from "../services/PartyService/PartyService.ts";
import PoliticianService from "../services/PoliticianService/PoliticianService.ts";
import PublicationService from "../services/PublicationService/PublicationService.ts";
import assignArticleRoutes from "./Article.ts";
import assignPartyRoutes from "./Party.ts";
import assignPoliticianRoutes from "./Politician.ts";
import assignPublicationRoutes from "./Publication.ts";
function defaultRoute(app: express.Application) {
    app.get('/', (_req, res) => {
        res.status(200).send('It works!');
    });
}

export default function assignRoutes(app: express.Application, objects: 
    {
        partyService: PartyService, 
        politicianService: PoliticianService, 
        publicationService: PublicationService,
        articleService: ArticleService}) {
    defaultRoute(app);
    assignPoliticianRoutes(app, objects);
    assignPartyRoutes(app, objects);
    assignPublicationRoutes(app, objects);
    assignArticleRoutes(app, objects);
}