"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const typeorm_1 = require("typeorm");
const Party_1 = __importDefault(require("../../../models/Party/Party"));
const PartyValidator_1 = __importDefault(require("../../../models/Party/PartyValidator"));
const PartyRepo_1 = __importDefault(require("../../../repos/PartyRepo"));
const PartyService_1 = __importDefault(require("../../../services/PartyService"));
function runPartyServiceTests() {
    describe('Party Service', () => {
        let partyRepo;
        let politicianRepo;
        let partyService;
        before(async () => {
            partyRepo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
            partyService = new PartyService_1.default(partyRepo, politicianRepo);
        });
        describe("Create", () => {
            it("should create a party", async () => {
                const party = await partyService.create("Test Party", "blob image");
                chai_1.expect(party.name).to.equal("Test Party");
                chai_1.expect(party.image).to.equal("blob image");
            });
            it("should not create a party with an invalid name", async () => {
                chai_1.expect(partyService.create("", "blob image")).to.eventually.be.rejected;
            });
            it("should not create a party with an invalid image", async () => {
                chai_1.expect(partyService.create("Test Party", "")).to.eventually.be.rejected;
            });
            afterEach(async () => {
                typeorm_1.getConnection("test").getRepository(Party_1.default).clear();
            });
        });
        describe("Get", () => {
            it("should get a party", async () => {
                const createdParty = await partyService.create("Test Party", "blob image");
                const party = await partyService.findById(createdParty.id);
                chai_1.expect(party.name).to.equal("Test Party");
                chai_1.expect(party.image).to.equal("blob image");
            });
            it("should not get a party with an invalid id", async () => {
                chai_1.expect(partyService.findById(0)).to.eventually.be.rejected;
            });
        });
        describe("Get All", () => {
            before(async () => {
                typeorm_1.getConnection("test").getRepository(Party_1.default).clear();
            });
            it("should get all parties", async () => {
                await partyService.create("Test Party", "blob image");
                await partyService.create("Test Party 2", "blob image 2");
                const parties = await partyService.findAll();
                chai_1.expect(parties.length).to.equal(2);
            });
        });
        describe("Update", () => {
            let createdParty;
            before(async () => {
                typeorm_1.getConnection("test").getRepository(Party_1.default).clear();
                createdParty = await partyService.create("Test Party", "blob image");
            });
            it("should update a party", async () => {
                const party = await partyService.update(createdParty.id, "Test Party 2", "blob image 2");
                chai_1.expect(party.name).to.equal("Test Party 2");
                chai_1.expect(party.image).to.equal("blob image 2");
            });
            it("should not update a party with an invalid id", async () => {
                chai_1.expect(partyService.update(-1, "Test Party", "blob image")).to.eventually.be.rejected;
            });
            it("should not update a party with an invalid name", async () => {
                chai_1.expect(partyService.update(createdParty.id, "", "blob image")).to.eventually.be.rejected;
            });
            it("should not update a party with an invalid image", async () => {
                chai_1.expect(partyService.update(createdParty.id, "Test Party", "")).to.eventually.be.rejected;
            });
        });
    });
}
exports.default = runPartyServiceTests;
