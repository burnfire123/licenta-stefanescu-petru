import { expect } from "chai";
import { getConnection } from "typeorm";
import PartyValidator from "../../../models/Party/PartyValidator";
import Politician from "../../../models/Politician/Politician";
import PartyRepo from "../../../repos/PartyRepo";
import PoliticianRepo from "../../../repos/PoliticianRepo";
import PartyService from "../../../services/PartyService";

export default function runPartyServiceTests() {
    describe('Party Service', () => {
        let partyRepo: PartyRepo;
        let politicianRepo: PoliticianRepo;
        let partyService: PartyService;
        before(async () => {
            partyRepo = new PartyRepo(getConnection("test"), new PartyValidator());
            partyService = new PartyService(partyRepo, politicianRepo);
        });
        describe("Create", () => {
            it("should create a party", async () => {
                const party = await partyService.create("Test Party", "blob image");
                expect(party.name).to.equal("Test Party");
                expect(party.image).to.equal("blob image");
            });
            it("should not create a party with an invalid name", async () => {
                const party = await partyService.create("", "blob image");
                expect(party).to.be.undefined;
            });
            it("should not create a party with an invalid image", async () => {
                const party = await partyService.create("Test Party", "");
                expect(party).to.be.undefined;
            });
        });
        describe("Get", () => {
            it("should get a party", async () => {
                await partyService.create("Test Party", "blob image");
                const party = await partyService.findById(0);
                expect(party.name).to.equal("Test Party");
                expect(party.image).to.equal("blob image");
            });
            it("should not get a party with an invalid id", async () => {
                const party = await partyService.findById(0);
                expect(party).to.be.undefined;
            });
        });
        describe("Get All", () => {
            it("should get all parties", async () => {
                await partyService.create("Test Party", "blob image");
                await partyService.create("Test Party 2", "blob image 2");
                const parties = await partyService.findAll();
                expect(parties.length).to.equal(2);
            });
        });
        describe("Update", () => {
            it("should update a party", async () => {
                await partyService.create("Test Party", "blob image");
                const party = await partyService.update(0, "Test Party 2", "blob image 2");
                expect(party.name).to.equal("Test Party 2");
                expect(party.image).to.equal("blob image 2");
            });
            it("should not update a party with an invalid id", async () => {
                const party = await partyService.update(0, "Test Party", "blob image");
                expect(party).to.be.undefined;
            });
            it("should not update a party with an invalid name", async () => {
                await partyService.create("Test Party", "blob image");
                const party = await partyService.update(0, "", "blob image");
                expect(party).to.be.undefined;
            });
            it("should not update a party with an invalid image", async () => {
                await partyService.create("Test Party", "blob image");
                const party = await partyService.update(0, "Test Party", "");
                expect(party).to.be.undefined;
            });
        });
    });
}