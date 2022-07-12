"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CustomError_1 = __importDefault(require("../models/Error/CustomError"));
class TypeORMRepo {
    validator;
    manager;
    entity;
    constructor(entityManager, entity, validator) {
        this.manager = entityManager;
        this.entity = entity;
        this.validator = validator;
    }
    async create(entity) {
        this.validator.validate(entity);
        return this.manager.save(entity);
    }
    async find(id) {
        return this.manager.findOne(this.entity, id);
    }
    async findAll() {
        return this.manager.find(this.entity);
    }
    async update(entity) {
        this.validator.validate(entity);
        const possibleMatch = await this.find(entity.id);
        if (!possibleMatch)
            throw new CustomError_1.default(`Entity with id ${entity.id} not found`, 404);
        return this.manager.save(entity);
    }
    async delete(id) {
        const possibleMatch = await this.find(id);
        if (!possibleMatch)
            throw new Error(`Entity with id ${id} not found`);
        await this.manager.delete(this.entity, id);
    }
}
exports.default = TypeORMRepo;
