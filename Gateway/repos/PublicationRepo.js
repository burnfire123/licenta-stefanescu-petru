"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Publication_1 = __importDefault(require("../models/Publication/Publication"));
const TypeORMRepo_1 = __importDefault(require("./TypeORMRepo"));
class PublicationRepo extends TypeORMRepo_1.default {
    constructor(entityManager, validator) {
        super(entityManager, Publication_1.default, validator);
    }
}
exports.default = PublicationRepo;
