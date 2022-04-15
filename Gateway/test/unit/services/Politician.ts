import { expect } from "chai";
import { getConnection } from "typeorm";
import PartyValidator from "../../../models/Party/PartyValidator";
import PoliticianValidator from "../../../models/Politician/PoliticianValidator";
import PartyRepo from "../../../repos/PartyRepo";
import PoliticianRepo from "../../../repos/PoliticianRepo";
import PoliticianService from "../../../services/PoliticianService";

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
                const politician = await politicianService.create("", "blob image");
                expect(politician).to.be.undefined;
            });
            it("should not create a politician with an invalid image", async () => {
                const politician = await politicianService.create("Test Politician", "");
                expect(politician).to.be.undefined;
            });
        });
        describe("Get", () => {
            it("should get a politician", async () => {
                await politicianService.create("Test Politician", "blob image", 0);
                const politician = await politicianService.findById(0);
                expect(politician.name).to.equal("Test Politician");
                expect(politician.image).to.equal("blob image");
            });
            it("should not get a politician with an invalid id", async () => {
                const politician = await politicianService.findById(0);
                expect(politician).to.be.undefined;
            });
        });
        describe("Get All", () => {
            it("should get all politicians", async () => {
                await politicianService.create("Test Politician", "blob image");
                await politicianService.create("Test Politician 2", "blob image 2");
                const politicians = await politicianService.findAll();
                expect(politicians.length).to.equal(2);
            });
        });
        describe("Update", () => {
            it("should update a politician", async () => {
                await politicianService.create("Test Politician", "blob image", 0);
                const politician = await politicianService.update(0, "Test Politician 2", "blob image 2");
                expect(politician.name).to.equal("Test Politician 2");
                expect(politician.image).to.equal("blob image 2");
            });
            it("should not update a politician with an invalid id", async () => {
                const politician = await politicianService.update(0, "Test Politician 2", "blob image 2");
                expect(politician).to.be.undefined;
            });
            it("should not update an invalid politician", async () => {
                await politicianService.create("Test Politician", "blob image");
                const politician = await politicianService.update(0, "", "blob image 2");
                expect(politician).to.be.undefined;
            });
        });
    });
}