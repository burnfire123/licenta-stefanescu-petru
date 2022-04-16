"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CustomError_1 = __importDefault(require("../models/Error/CustomError"));
const Politician_1 = __importDefault(require("../models/Politician/Politician"));
const Repo_1 = __importDefault(require("./Repo"));
class PoliticianRepo extends Repo_1.default {
    constructor(connection, validator) {
        super(connection, validator);
    }
    async create(entity) {
        this.validator.validate(entity);
        return this.connection.getRepository(Politician_1.default).save(entity);
    }
    async find(id) {
        if (id !== 0 && !id) {
            throw new CustomError_1.default("Id is undefined", 400);
        }
        const result = await this.connection.getRepository(Politician_1.default).findOne(id);
        if (!result)
            throw new CustomError_1.default(`Politician with id ${id} not found`, 404);
        return result;
    }
    findAll() {
        return this.connection.getRepository(Politician_1.default).find();
    }
    async update(entity) {
        await this.find(entity.id);
        this.validator.validate(entity);
        return this.connection.getRepository(Politician_1.default).save(entity);
    }
    async delete(id) {
        super.delete(id);
        await this.connection.getRepository(Politician_1.default).delete(id);
    }
}
exports.default = PoliticianRepo;
