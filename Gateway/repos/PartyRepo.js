"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Party_1 = __importDefault(require("../models/Party/Party"));
const TypeORMRepo_1 = __importDefault(require("./TypeORMRepo"));
class PartyRepo extends TypeORMRepo_1.default {
    constructor(entityManager, validator) {
        super(entityManager, Party_1.default, validator);
    }
}
exports.default = PartyRepo;
