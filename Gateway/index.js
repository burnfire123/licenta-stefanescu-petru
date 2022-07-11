"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const views_1 = __importDefault(require("./views"));
const PartyRepo_1 = __importDefault(require("./repos/PartyRepo"));
const constants_1 = __importDefault(require("./constants"));
const PartyValidator_1 = __importDefault(require("./models/Party/PartyValidator"));
const typeorm_1 = require("typeorm");
const PoliticianValidator_1 = __importDefault(require("./models/Politician/PoliticianValidator"));
const PoliticianRepo_1 = __importDefault(require("./repos/PoliticianRepo"));
const PartyService_1 = __importDefault(require("./services/PartyService"));
const PoliticianService_1 = __importDefault(require("./services/PoliticianService"));
const cors_1 = __importDefault(require("cors"));
async function main() {
    const app = (0, express_1.default)();
    app.use(express_1.default.json({
        limit: '50mb'
    }));
    app.use((0, cors_1.default)());
    const port = process.env.PORT || 3000;
    await (0, constants_1.default)();
    const entityManager = (0, typeorm_1.getConnection)().manager;
    const partyRepo = new PartyRepo_1.default(entityManager, new PartyValidator_1.default());
    const politicianRepo = new PoliticianRepo_1.default(entityManager, new PoliticianValidator_1.default());
    const partyService = new PartyService_1.default(partyRepo, politicianRepo);
    const politicianService = new PoliticianService_1.default(politicianRepo, partyRepo);
    (0, views_1.default)(app, { partyService, politicianService });
    app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });
}
main();
