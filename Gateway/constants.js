"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
require("reflect-metadata");
const Politician_1 = __importDefault(require("./models/Politician/Politician"));
const Party_1 = __importDefault(require("./models/Party/Party"));
async function initConstants() {
    await typeorm_1.createConnection({
        type: "better-sqlite3",
        database: "./test.sqlite",
        entities: [Party_1.default, Politician_1.default],
        synchronize: true,
        logging: false,
        dropSchema: true,
        name: "test",
    });
    await typeorm_1.createConnection({
        type: "better-sqlite3",
        database: "./main.sqlite",
        entities: [Party_1.default, Politician_1.default],
        synchronize: true,
        logging: false,
        dropSchema: false,
        name: "default"
    });
}
exports.default = initConstants;
