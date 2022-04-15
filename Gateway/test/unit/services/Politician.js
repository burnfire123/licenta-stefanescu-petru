"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const typeorm_1 = require("typeorm");
const PartyValidator_1 = __importDefault(require("../../../models/Party/PartyValidator"));
const PoliticianValidator_1 = __importDefault(require("../../../models/Politician/PoliticianValidator"));
const PartyRepo_1 = __importDefault(require("../../../repos/PartyRepo"));
const PoliticianRepo_1 = __importDefault(require("../../../repos/PoliticianRepo"));
const PoliticianService_1 = __importDefault(require("../../../services/PoliticianService"));
const Politician_1 = __importDefault(require("../../../models/Politician/Politician"));
function runPoliticianServiceTests() {
    describe('Politician Service', function () {
        let politicianService;
        let partyRepo;
        let politicianRepo;
        before(async () => {
            partyRepo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
            politicianRepo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
            politicianService = new PoliticianService_1.default(politicianRepo, partyRepo);
        });
        describe("Create", () => {
            it("should create a politician", async () => {
                const politician = await politicianService.create("Test Politician", "blob image");
                chai_1.expect(politician.name).to.equal("Test Politician");
                chai_1.expect(politician.image).to.equal("blob image");
            });
            it("should not create a politician with an invalid name", async () => {
                chai_1.expect(politicianService.create("", "blob image")).to.eventually.be.rejected;
            });
            it("should not create a politician with an invalid image", async () => {
                chai_1.expect(politicianService.create("Test Politician", "")).to.eventually.be.rejected;
            });
            after(async () => {
                typeorm_1.getConnection("test").getRepository(Politician_1.default).clear();
            });
        });
        describe("Get", () => {
            it("should get a politician", async () => {
                const createdPolitician = await politicianService.create("Test Politician", "blob image");
                const politician = await politicianService.findById(createdPolitician.id);
                chai_1.expect(politician.name).to.equal("Test Politician");
                chai_1.expect(politician.image).to.equal("blob image");
            });
            it("should not get a politician with an invalid id", async () => {
                chai_1.expect(politicianService.findById(0)).to.eventually.be.rejected;
            });
        });
        describe("Get All", () => {
            before(async () => {
                typeorm_1.getConnection("test").getRepository(Politician_1.default).clear();
            });
            it("should get all politicians", async () => {
                await politicianService.create("Test Politician", "blob image");
                await politicianService.create("Test Politician 2", "blob image 2");
                const politicians = await politicianService.findAll();
                chai_1.expect(politicians.length).to.equal(2);
            });
        });
        describe("Update", () => {
            let createdPolitician;
            before(async () => {
                createdPolitician = await politicianService.create("Test Politician", "blob image");
            });
            it("should update a politician", async () => {
                const politician = await politicianService.update(createdPolitician.id, "Test Politician 2", "blob image 2");
                chai_1.expect(politician.name).to.equal("Test Politician 2");
                chai_1.expect(politician.image).to.equal("blob image 2");
            });
            it("should not update a politician with an invalid id", async () => {
                chai_1.expect(politicianService.update(-1, "Test Politician 2", "blob image 2")).to.eventually.be.rejected;
            });
            it("should not update an invalid politician", async () => {
                chai_1.expect(politicianService.update(createdPolitician.id, "", "blob image 2")).to.eventually.be.rejected;
            });
        });
    });
}
exports.default = runPoliticianServiceTests;
