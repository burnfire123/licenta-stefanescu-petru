"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_http_1 = __importDefault(require("chai-http"));
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("../../routes"));
const Politician_1 = __importDefault(require("./Politician"));
const chai_1 = __importStar(require("chai"));
const typeorm_1 = require("typeorm");
const PartyValidator_1 = __importDefault(require("../../models/Party/PartyValidator"));
const PoliticianValidator_1 = __importDefault(require("../../models/Politician/PoliticianValidator"));
const PartyRepo_1 = __importDefault(require("../../repos/PartyRepo"));
const PoliticianRepo_1 = __importDefault(require("../../repos/PoliticianRepo"));
const PartyService_1 = __importDefault(require("../../services/PartyService"));
const PoliticianService_1 = __importDefault(require("../../services/PoliticianService"));
const constants_1 = __importDefault(require("../../constants"));
chai_1.default.use(chai_http_1.default);
function runIntegrationTests() {
    constants_1.default();
    const app = express_1.default();
    const partyRepo = new PartyRepo_1.default(typeorm_1.getConnection("test"), new PartyValidator_1.default());
    const politicianRepo = new PoliticianRepo_1.default(typeorm_1.getConnection("test"), new PoliticianValidator_1.default());
    const partyService = new PartyService_1.default(partyRepo, politicianRepo);
    const politicianService = new PoliticianService_1.default(politicianRepo, partyRepo);
    routes_1.default(app, { partyService, politicianService });
    describe('Integration Tests', function () {
        describe("GET /", function () {
            it("should return 200", function (done) {
                chai_1.request(app)
                    .get("/")
                    .end((err, res) => {
                    chai_1.expect(res.status).to.equal(200);
                    done();
                });
            });
        });
        Politician_1.default(app);
    });
}
exports.default = runIntegrationTests;
