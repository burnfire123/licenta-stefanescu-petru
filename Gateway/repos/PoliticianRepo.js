"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Politician_1 = __importDefault(require("../models/Politician/Politician"));
const TypeORMRepo_1 = __importDefault(require("./TypeORMRepo"));
class PoliticianRepo extends TypeORMRepo_1.default {
    constructor(entityManager, validator) {
        super(entityManager, Politician_1.default, validator);
    }
}
exports.default = PoliticianRepo;
