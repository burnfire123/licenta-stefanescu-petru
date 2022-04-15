import * as express from "express";
import PartyService from "./services/PartyService";
import PoliticianService from "./services/PoliticianService";
function defaultRoute(app: express.Application) {
    app.get('/', (_req, res) => {
        res.send('It works!');
    });
}

export default function assignRoutes(app: express.Application, objects: 
    {partyService: PartyService, politicianService: PoliticianService}) {
    defaultRoute(app);
}