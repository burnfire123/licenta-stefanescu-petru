"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
require("reflect-metadata");
const Politician_1 = __importDefault(require("./models/Politician/Politician"));
const Party_1 = __importDefault(require("./models/Party/Party"));
const Article_1 = __importDefault(require("./models/Article/Article"));
const dotenv_1 = __importDefault(require("dotenv"));
const Membership_1 = __importDefault(require("./models/Membership/Membership"));
const Publication_1 = __importDefault(require("./models/Publication/Publication"));
dotenv_1.default.config();
const { DB_USER, DB_PASS, DB_HOST, DB_PORT } = process.env;
const DB_TYPE = "postgres";
async function initConstants() {
    const entities = [
        Politician_1.default,
        Party_1.default,
        Article_1.default,
        Publication_1.default,
        Membership_1.default
    ];
    try {
        await (0, typeorm_1.createConnection)({
            type: DB_TYPE,
            database: "test_thesis",
            host: DB_HOST,
            port: parseInt(DB_PORT),
            username: DB_USER,
            password: DB_PASS,
            entities: entities,
            synchronize: true,
            logging: false,
            dropSchema: true,
            name: "test",
        });
        await (0, typeorm_1.createConnection)({
            type: DB_TYPE,
            database: "main_thesis",
            host: DB_HOST,
            port: parseInt(DB_PORT),
            username: DB_USER,
            password: DB_PASS,
            entities: entities,
            synchronize: true,
            logging: false,
            dropSchema: false,
            name: "default",
        });
    }
    catch (e) {
        if (e.code === "ECONNREFUSED") {
            console.error("Error while connecting to database");
        }
        throw e;
    }
}
exports.default = initConstants;
