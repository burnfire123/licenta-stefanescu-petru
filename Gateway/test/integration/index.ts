import chaiHttp from "chai-http";
import express from "express";
import assignRoutes from "../../views";
import runPoliticianIntegrationTests from "./Politician";
import chai from "chai";
import { getConnection } from "typeorm";
import PartyValidator from "../../models/Party/PartyValidator";
import PoliticianValidator from "../../models/Politician/PoliticianValidator";
import PartyRepo from "../../repos/PartyRepo";
import PoliticianRepo from "../../repos/PoliticianRepo";
import PartyService from "../../services/PartyService";
import PoliticianService from "../../services/PoliticianService";
import initConstants from "../../constants";
import runPartyIntegrationTests from "./Party";

chai.use(chaiHttp);

const request = chai.request;
const expect = chai.expect;

export default async function runIntegrationTests(){
    await initConstants();
    const app = express();
    app.use(express.json());

    const partyRepo = new PartyRepo(getConnection("test"), new PartyValidator());
    const politicianRepo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());

    const partyService = new PartyService(partyRepo, politicianRepo);
    const politicianService = new PoliticianService(politicianRepo, partyRepo);

    assignRoutes(app, {partyService, politicianService});

    describe('Integration Tests', function(){
        describe("GET /", function(){
            it("should return 200", function(done){
                request(app)
                    .get("/")
                    .end((err: any, res: any) => {
                        expect(res.status).to.equal(200);
                        done();
                    });
            });
        });
        runPoliticianIntegrationTests(app);
        runPartyIntegrationTests(app);
    });
}