import { typeorm } from "../utils/packageHelper.ts";
import { EntityId } from "../models/Entity.ts";
import CustomError from "../models/Error/CustomError.ts";
import Validator from "../models/Validator/Validator.ts";
import Repo from "./AbstractRepo.ts";
const { EntityManager, EntityTarget, ObjectLiteral } = typeorm;

export default abstract class TypeORMRepo<E extends ObjectLiteral> implements Repo<E> {
    private validator: Validator<E>;
    private manager: EntityManager;
    private entity: EntityTarget<E>;
    constructor(entityManager: EntityManager, entity: EntityTarget<E>, validator: Validator<E>) {
        this.manager = entityManager;
        this.entity = entity;
        this.validator = validator;
    }
    async create(entity: E): Promise<E> {
        this.validator.validate(entity);
        return this.manager.save(entity);
    }
    async find(id: EntityId): Promise<E | undefined> {
        return this.manager.findOne(this.entity, id);
    }
    async findAll(): Promise<E[]> {
        return this.manager.find(this.entity);
    }
    async update(entity: E): Promise<E> {
        this.validator.validate(entity);
        const possibleMatch = await this.find(entity.id);
        if(!possibleMatch)
            throw new CustomError(`Entity with id ${entity.id} not found`, 404);
        return this.manager.save(entity);
    }
    async delete(id: number): Promise<void>{
        const possibleMatch = await this.find(id);
        if(!possibleMatch)
            throw new CustomError(`Entity with id ${id} not found`, 404);
        await this.manager.delete(this.entity, id);
    }
}