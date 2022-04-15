import { expect } from "chai";
import { getConnection } from "typeorm";
import PartyValidator from "../../../models/Party/PartyValidator";
import PoliticianValidator from "../../../models/Politician/PoliticianValidator";
import PartyRepo from "../../../repos/PartyRepo";
import PoliticianRepo from "../../../repos/PoliticianRepo";
import PoliticianService from "../../../services/PoliticianService";
import Politician from "../../../models/Politician/Politician";

export default function runPoliticianServiceTests(){
    describe('Politician Service', function(){
        let politicianService: PoliticianService;
        let partyRepo: PartyRepo;
        let politicianRepo: PoliticianRepo;
        before(async () => {
            partyRepo = new PartyRepo(getConnection("test"), new PartyValidator());
            politicianRepo = new PoliticianRepo(getConnection("test"), new PoliticianValidator());
            politicianService = new PoliticianService(politicianRepo, partyRepo);
        });
        describe("Create", () => {
            it("should create a politician", async () => {
                const politician = await politicianService.create("Test Politician", "blob image");
                expect(politician.name).to.equal("Test Politician");
                expect(politician.image).to.equal("blob image");
            });
            it("should not create a politician with an invalid name", async () => {
                expect(politicianService.create("", "blob image")).to.eventually.be.rejected;
            });
            it("should not create a politician with an invalid image", async () => {
                expect(politicianService.create("Test Politician", "")).to.eventually.be.rejected;
            });
            after(async () => {
                getConnection("test").getRepository(Politician).clear();
            });
        });
        describe("Get", () => {
            it("should get a politician", async () => {
                const createdPolitician = await politicianService.create("Test Politician", "blob image");
                const politician = await politicianService.findById(createdPolitician.id as number);
                expect(politician.name).to.equal("Test Politician");
                expect(politician.image).to.equal("blob image");
            });
            it("should not get a politician with an invalid id", async () => {
                expect(politicianService.findById(0)).to.eventually.be.rejected;
            });
        });
        describe("Get All", () => {
            before(async () => {
                getConnection("test").getRepository(Politician).clear();
            });
            it("should get all politicians", async () => {
                await politicianService.create("Test Politician", "blob image");
                await politicianService.create("Test Politician 2", "blob image 2");
                const politicians = await politicianService.findAll();
                expect(politicians.length).to.equal(2);
            });
        });
        describe("Update", () => {
            let createdPolitician: Politician;
            before(async () => {
                createdPolitician = await politicianService.create("Test Politician", "blob image");
            });
            it("should update a politician", async () => {
                const politician = await politicianService.update(createdPolitician.id as number, "Test Politician 2", "blob image 2");
                expect(politician.name).to.equal("Test Politician 2");
                expect(politician.image).to.equal("blob image 2");
            });
            it("should not update a politician with an invalid id", async () => {
                expect(politicianService.update(-1, "Test Politician 2", "blob image 2")).to.eventually.be.rejected;
            });
            it("should not update an invalid politician", async () => {
                expect(politicianService.update(createdPolitician.id as number, "", "blob image 2")).to.eventually.be.rejected;
            });
        });
    });
}