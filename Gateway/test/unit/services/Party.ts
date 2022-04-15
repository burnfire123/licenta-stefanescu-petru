import { expect } from "chai";
import { getConnection } from "typeorm";
import Party from "../../../models/Party/Party";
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
                expect(partyService.create("", "blob image")).to.eventually.be.rejected;
            });
            it("should not create a party with an invalid image", async () => {
                expect(partyService.create("Test Party", "")).to.eventually.be.rejected;
            });
            afterEach(async () => {
                getConnection("test").getRepository(Party).clear();
            });
        });
        describe("Get", () => {
            it("should get a party", async () => {
                const createdParty = await partyService.create("Test Party", "blob image");
                const party = await partyService.findById(createdParty.id as number);
                expect(party.name).to.equal("Test Party");
                expect(party.image).to.equal("blob image");
            });
            it("should not get a party with an invalid id", async () => {
                expect(partyService.findById(0)).to.eventually.be.rejected;
            });
        });
        describe("Get All", () => {
            before(async () => {
                getConnection("test").getRepository(Party).clear();
            });
            it("should get all parties", async () => {
                await partyService.create("Test Party", "blob image");
                await partyService.create("Test Party 2", "blob image 2");
                const parties = await partyService.findAll();
                expect(parties.length).to.equal(2);
            });
        });
        describe("Update", () => {
            let createdParty : Party;
            before(async () => {
                getConnection("test").getRepository(Party).clear();
                createdParty = await partyService.create("Test Party", "blob image");
            });
            it("should update a party", async () => {
                const party = await partyService.update(createdParty.id as number, "Test Party 2", "blob image 2");
                expect(party.name).to.equal("Test Party 2");
                expect(party.image).to.equal("blob image 2");
            });
            it("should not update a party with an invalid id", async () => {
                expect(partyService.update(-1, "Test Party", "blob image")).to.eventually.be.rejected;
            });
            it("should not update a party with an invalid name", async () => {
                expect(partyService.update(createdParty.id as number, "", "blob image")).to.eventually.be.rejected;
            });
            it("should not update a party with an invalid image", async () => {
                expect(partyService.update(createdParty.id as number, "Test Party", "")).to.eventually.be.rejected;
            });
        });
    });
}