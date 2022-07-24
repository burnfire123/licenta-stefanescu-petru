import * as express from "express";
import ArticleService from "../services/ArticleService/ArticleService";
import PartyService from "../services/PartyService/PartyService";
import PoliticianService from "../services/PoliticianService/PoliticianService";
import PublicationService from "../services/PublicationService/PublicationService";
import assignArticleRoutes from "./Article";
import assignPartyRoutes from "./Party";
import assignPoliticianRoutes from "./Politician";
import assignPublicationRoutes from "./Publication";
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